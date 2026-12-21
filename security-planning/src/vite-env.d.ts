/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE_PATH?: string;
  readonly VITE_PILOT_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}