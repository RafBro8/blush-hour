// Copies MediaPipe's face-tracking engine (WebAssembly) into public/ so the
// live try-on loads it from this site, never from a third party. Runs before
// dev and build; the files are not committed (they come from node_modules).
import { copyFileSync, mkdirSync } from "node:fs";

const from = "node_modules/@mediapipe/tasks-vision/wasm";
const to = "public/tryon/wasm";
mkdirSync(to, { recursive: true });
for (const f of ["vision_wasm_internal.js", "vision_wasm_internal.wasm"]) copyFileSync(`${from}/${f}`, `${to}/${f}`);
console.log("try-on engine copied to", to);
