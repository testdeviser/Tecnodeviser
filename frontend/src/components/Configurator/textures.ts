import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";
import type { MaterialId } from "./configurator.data";

// Procedural textures drawn on canvases, so the hero needs no image or model downloads.
// Upholstery textures are grey-scale bump maps; the wood texture is a colour map.

const SIZE = 512;

function createCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d")!;
  return { canvas, ctx };
}

function finish(canvas: HTMLCanvasElement, repeat: number, color = false) {
  const texture = new CanvasTexture(canvas);
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.anisotropy = 8;
  if (color) texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** Fine pebbled grain. */
function leather() {
  const { canvas, ctx } = createCanvas();
  ctx.fillStyle = "rgb(128,128,128)";
  ctx.fillRect(0, 0, SIZE, SIZE);
  for (let i = 0; i < 9000; i++) {
    const shade = 95 + Math.random() * 70;
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.55)`;
    ctx.beginPath();
    ctx.arc(Math.random() * SIZE, Math.random() * SIZE, 1 + Math.random() * 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  return finish(canvas, 2);
}

/** Tight basket weave. */
function fabric() {
  const { canvas, ctx } = createCanvas();
  ctx.fillStyle = "rgb(120,120,120)";
  ctx.fillRect(0, 0, SIZE, SIZE);
  const step = 8;
  for (let y = 0; y < SIZE; y += step) {
    for (let x = 0; x < SIZE; x += step) {
      const horizontal = ((x + y) / step) % 2 === 0;
      const shade = 150 + Math.random() * 50;
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      if (horizontal) ctx.fillRect(x, y + 1, step, step - 2);
      else ctx.fillRect(x + 1, y, step - 2, step);
    }
  }
  return finish(canvas, 3);
}

/** Dense looped texture. */
function boucle() {
  const { canvas, ctx } = createCanvas();
  ctx.fillStyle = "rgb(90,90,90)";
  ctx.fillRect(0, 0, SIZE, SIZE);
  for (let i = 0; i < 5200; i++) {
    const shade = 140 + Math.random() * 110;
    ctx.strokeStyle = `rgb(${shade},${shade},${shade})`;
    ctx.lineWidth = 1.5 + Math.random() * 1.5;
    ctx.beginPath();
    ctx.arc(Math.random() * SIZE, Math.random() * SIZE, 2.5 + Math.random() * 4, 0, Math.PI * 2);
    ctx.stroke();
  }
  return finish(canvas, 2);
}

export function createUpholsteryBump(material: MaterialId) {
  if (material === "fabric") return fabric();
  if (material === "boucle") return boucle();
  return leather();
}

/** Bent-plywood style grain in the given base and grain colours. */
export function createWoodTexture(base: string, grain: string) {
  const { canvas, ctx } = createCanvas();
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.strokeStyle = grain;
  for (let i = 0; i < 70; i++) {
    const y = Math.random() * SIZE;
    const amplitude = 4 + Math.random() * 10;
    const frequency = 0.008 + Math.random() * 0.01;
    ctx.globalAlpha = 0.15 + Math.random() * 0.35;
    ctx.lineWidth = 0.6 + Math.random() * 2.2;
    ctx.beginPath();
    for (let x = 0; x <= SIZE; x += 8) {
      const yy = y + Math.sin(x * frequency + i) * amplitude;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  return finish(canvas, 1, true);
}
