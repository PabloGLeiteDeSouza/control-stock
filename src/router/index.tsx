import { createHashRouter, RouteObject, RouterProvider } from "react-router"
import SessionRoot from "../providers/session/root";
import { getAutoRoutes } from "./autoRouter";
import AppProvider from "@/providers/app";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <SessionRoot />,
    children: getAutoRoutes(),
  },
];

const router = createHashRouter(routes);

const AppRouter: React.FC = () => {
    return (
      <AppProvider>
        <RouterProvider router={router}/>
      </AppProvider>
    )
}

export default AppRouter;