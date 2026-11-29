/// <reference types="vite/client" />

interface Window {
  /** Actions held before hydration (src/lib/prehydration.ts). */
  __krQueue?: import("./lib/prehydration").PrehydrationAction[];
}
