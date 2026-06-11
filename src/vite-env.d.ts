/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASEURL: string;
  readonly VITE_BFF_SOCKET_URL: string;
  readonly VITE_BASENAME?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
