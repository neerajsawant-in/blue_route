/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of a hosted Express API, for static hosting (e.g. GitHub Pages). */
  readonly VITE_API_URL?: string;
  /** "1" for static builds: without VITE_API_URL, forms open a pre-filled email. */
  readonly VITE_STATIC?: string;
}
