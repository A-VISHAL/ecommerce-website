/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  // Add any other VITE_ prefixed environment variables here that you use
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}