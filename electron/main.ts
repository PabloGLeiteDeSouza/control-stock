import { app, BrowserWindow, dialog, ipcMain, shell } from 'electron'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import Store from 'electron-store'

const require = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))

process.env.APP_ROOT = path.join(__dirname, '..')

export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')

if (process.env.NODE_ENV === 'development') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL
  ? path.join(process.env.APP_ROOT, 'public')
  : RENDERER_DIST

const store = new Store()
let win: BrowserWindow | null

function createWindow() {
  win = new BrowserWindow({
    icon: path.join(process.env.VITE_PUBLIC, 'electron-vite.svg'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
    },
  })

  win.webContents.on('did-finish-load', () => {
    win?.webContents.send('main-process-message', new Date().toLocaleString())
  })

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL)
  } else {
    win.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }
}

// Registrar protocolo personalizado
if (process.defaultApp) {
  // Necessário no Windows para dev
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient(import.meta.env.VITE_PUBLIC_PROTOCOL_APP, process.execPath, [
      path.resolve(process.argv[1]),
    ])
  }
} else {
  app.setAsDefaultProtocolClient(import.meta.env.VITE_PUBLIC_PROTOCOL_APP)
}

// Handler para macOS (chamado sempre que uma URL é aberta)
app.on('open-url', async (event, url) => {
  event.preventDefault()
  handleDeepLink(url)
})

// Handler para Windows/Linux (segunda instância)
const gotTheLock = app.requestSingleInstanceLock()
if (!gotTheLock) {
  app.quit()
} else {
  app.on('second-instance', (_, commandLine) => {
    const deeplink = commandLine.find(arg => arg.startsWith(`${import.meta.env.VITE_PUBLIC_PROTOCOL_APP}://`))
    if (deeplink) {
      handleDeepLink(deeplink)
    }
    if (win) {
      if (win.isMinimized()) win.restore()
      win.focus()
    }
  })

  app.whenReady().then(createWindow)
}

// Função para processar o deep link
async function handleDeepLink(url: string) {
  try {
    const parsed = new URL(url)
    if (parsed.hostname === 'callback') {
      const params = Object.fromEntries(parsed.searchParams.entries())
      console.log(`${import.meta.env.VITE_PUBLIC_API_URL}/user/${params.id}`);
      const res = await fetch(
        `${import.meta.env.VITE_PUBLIC_API_URL}/user/${params.id}`,
        {
          method: 'GET',
        }
      )
      if (!res.ok) throw new Error('Failed to fetch user data')
      const user = await res.json()
      if (win) win.webContents.send('auth-data', { user, access_token: params.token })
    }
  } catch (err) {
    console.error('Erro ao processar URL:', err)
    dialog.showErrorBox('Erro', `Não foi possível processar a URL: ${url}`)
  }
}

// Métodos do electron-store
ipcMain.handle('store:get', async (_, key) => store.get(key))
ipcMain.handle('store:set', async (_, key, value) => store.set(key, value))
ipcMain.handle('store:remove', async (_, key) => store.delete(key))

// Abrir navegador externo para autenticação social
ipcMain.handle('auth-social', async (_, method: string) => {
  const url = `${import.meta.env.VITE_PUBLIC_API_URL}/auth/${method}/sign-in`
  console.log('Abrindo:', url)
  await shell.openExternal(url)
})
