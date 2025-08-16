/// <reference types="vite-plugin-electron/electron-env" />

declare namespace NodeJS {
  interface ProcessEnv {
    /**
     * Caminho raiz da aplicação.
     * Ex.: "D:/apps/control-stock"
     */
    APP_ROOT: string

    /** /dist/ ou /public/ */
    VITE_PUBLIC: string

    /** Variáveis que serão usadas pelo Vite no renderer */
    VITE_API_URL: string
    VITE_FACEBOOK_CLIENT_ID: string
    VITE_GOOGLE_CLIENT_ID: string
    VITE_GITHUB_CLIENT_ID: string
  }
}

// Tipagem global para uso no Renderer process
interface Window {
  ipcRenderer: import('electron').IpcRenderer
  app: {
    removeAuthSocialListeners(): unknown
    store: {
      get: <T = any>(key: string) => Promise<T | undefined>
      set: (key: string, value: any) => Promise<void>
      remove: (key: string) => Promise<void>
    }
    authSocial: (provider: string) => void
    onAuthSocial: (callback: (data: unknown) => void) => Electron.IpcRenderer
  }
}
