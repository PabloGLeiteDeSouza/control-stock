// src/router/autoRoutes.tsx
import React, { Suspense } from "react";
import type { RouteObject } from "react-router";

const modules = import.meta.glob("../app/**/*.{tsx,jsx}"); // Vite API

type Node = {
  children: Record<string, Node>;
  layout?: string; // caminho do arquivo layout
  index?: string;  // caminho do arquivo index
  files: Array<{ name: string; file: string }>;
};

function stripExt(name: string) {
  return name.replace(/\.(tsx|jsx)$/, "");
}

function toSegment(name: string) {
  // dynamic segment: [id] -> :id
  if (/^\[.+\]$/.test(name)) {
    return ":" + name.slice(1, -1);
  }
  return name;
}

function lazyElement(importer: () => Promise<any>) {
  const Comp = React.lazy(importer);
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <Comp />
    </Suspense>
  );
}

/* build tree */
const root: Node = { children: {}, files: [] };

Object.keys(modules).forEach((fullPath) => {
  // fullPath exemplo: '../app/index.tsx'
  const relative = fullPath.replace(/^(\.\.\/)?app\//, ""); // 'index.tsx' ou 'dashboard/index.tsx'
  const parts = relative.split("/");
  let node = root;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const isFile = i === parts.length - 1;
    if (isFile) {
      if (part === "_layout.tsx" || part === "layout.tsx" || part === "_layout.jsx") {
        node.layout = fullPath;
      } else if (part === "index.tsx" || part === "index.jsx") {
        node.index = fullPath;
      } else {
        node.files.push({ name: part, file: fullPath });
      }
    } else {
      const key = stripExt(part);
      if (!node.children[key]) node.children[key] = { children: {}, files: [] };
      node = node.children[key];
    }
  }
});

/* transforma árvore em RouteObject[] para react-router */
function buildRoutes(node: Node): RouteObject[] {
  const routes: RouteObject[] = [];

  // index route (path === '')
  if (node.index) {
    routes.push({
      index: true,
      element: lazyElement((modules as any)[node.index]),
    });
  }

  // files no nível (ex: about.tsx -> path 'about')
  for (const f of node.files) {
    const name = stripExt(f.name);
    const seg = toSegment(name);
    routes.push({
      path: seg,
      element: lazyElement((modules as any)[f.file]),
    });
  }

  // children folders
  for (const [dirName, child] of Object.entries(node.children)) {
    const seg = toSegment(dirName);
    const childRoutes = buildRoutes(child); // recursivo

    const route: RouteObject = {
      path: seg,
      children: childRoutes,
    };

    if (child.layout) {
      route.element = lazyElement((modules as any)[child.layout]);
    }

    routes.push(route);
  }

  return routes;
}

export function getAutoRoutes(): RouteObject[] {
  return buildRoutes(root);
}
