import { canvasUsesGraphicsCard } from "./graphicsCard";

// null: this browser cannot do 3D inside a worker (older Safari), so the page has to check itself.
const canUse3D = !!new OffscreenCanvas(1, 1).getContext("webgl2");
self.postMessage(canUse3D ? canvasUsesGraphicsCard(new OffscreenCanvas(1, 1)) : null);
