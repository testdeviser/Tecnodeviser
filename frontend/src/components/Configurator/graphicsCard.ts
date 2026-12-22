// Finds out whether a graphics card draws 3D on this device. Without one (some office PCs, virtual
// machines and remote desktops) the processor draws every frame, which slows the whole page down.

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i;

export function canvasUsesGraphicsCard(canvas: HTMLCanvasElement | OffscreenCanvas) {
  try {
    const gl = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) as WebGL2RenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !SOFTWARE_RENDERER.test(name);
  } catch {
    return false;
  }
}

/** Checks in a background worker, because starting 3D can hold up the page for seconds without a card. */
export function checkGraphicsCard(): Promise<boolean> {
  const checkHere = () => canvasUsesGraphicsCard(document.createElement("canvas"));
  if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined") return Promise.resolve(checkHere());
  return new Promise((resolve) => {
    let worker: Worker;
    const finish = (result: () => boolean) => {
      window.clearTimeout(timeout);
      worker?.terminate();
      resolve(result());
    };
    // A device that needs this long to start 3D is too slow for it.
    const timeout = window.setTimeout(() => finish(() => false), 8000);
    try {
      worker = new Worker(new URL("./graphicsCard.worker.ts", import.meta.url), { type: "module" });
      worker.onmessage = ({ data }: MessageEvent<boolean | null>) => finish(() => data ?? checkHere());
      worker.onerror = () => finish(checkHere);
    } catch {
      finish(checkHere);
    }
  });
}
