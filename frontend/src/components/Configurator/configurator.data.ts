// Shared option data for the 2D & 3D Product Configurator landing page hero.
// The 3D scene, the 2D preview and the customise panel all read from here.

export type MaterialId = "leather" | "fabric" | "boucle";
export type ShellId = "walnut" | "oak" | "ebony";
export type LegsId = "metal-black" | "chrome" | "aluminium";

export type ColorOption = { id: string; label: string; hex: string };

export type ChairConfig = {
  color: string;
  material: MaterialId;
  shell: ShellId;
  legs: LegsId;
};

export const colorOptions: ColorOption[] = [
  { id: "cognac", label: "Cognac", hex: "#B8622A" },
  { id: "navy", label: "Navy", hex: "#2C4466" },
  { id: "olive", label: "Forest Green", hex: "#3F6B35" },
  { id: "cream", label: "Cream", hex: "#EDE6D6" },
  { id: "black", label: "Black", hex: "#1C1C1E" },
];

export const materialOptions: { id: MaterialId; label: string }[] = [
  { id: "leather", label: "Leather" },
  { id: "fabric", label: "Fabric" },
  { id: "boucle", label: "Boucle" },
];

export const shellOptions: { id: ShellId; label: string; hex: string; grain: string }[] = [
  { id: "walnut", label: "Walnut", hex: "#7A4A2A", grain: "#5A3219" },
  { id: "oak", label: "Oak", hex: "#C39A64", grain: "#A57D4B" },
  { id: "ebony", label: "Ebony", hex: "#2E2621", grain: "#1C1612" },
];

export const legsOptions: { id: LegsId; label: string; hex: string; metalness: number; roughness: number }[] = [
  { id: "metal-black", label: "Metal Black", hex: "#1E1F22", metalness: 0.6, roughness: 0.35 },
  { id: "chrome", label: "Chrome", hex: "#D9DCE0", metalness: 1, roughness: 0.08 },
  { id: "aluminium", label: "Aluminium", hex: "#A9ADB3", metalness: 0.9, roughness: 0.3 },
];

export const defaultChairConfig: ChairConfig = {
  color: colorOptions[0].hex,
  material: "leather",
  shell: "walnut",
  legs: "metal-black",
};

/** Demo pricing for the banner configurator: base price plus a surcharge per option (USD). */
export const BASE_CHAIR_PRICE = 1290;
export const optionPrices = {
  // Every option in a group has its own surcharge, so each selection changes the total.
  color: { "#B8622A": 0, "#2C4466": 25, "#3F6B35": 45, "#EDE6D6": 35, "#1C1C1E": 15 } as Record<string, number>,
  material: { leather: 0, fabric: 90, boucle: 160 } as Record<MaterialId, number>,
  shell: { walnut: 0, oak: 55, ebony: 95 } as Record<ShellId, number>,
  legs: { "metal-black": 0, chrome: 75, aluminium: 50 } as Record<LegsId, number>,
};

/** Total price of a configuration. */
export const chairPrice = (config: ChairConfig) =>
  BASE_CHAIR_PRICE +
  (optionPrices.color[config.color] ?? 0) +
  optionPrices.material[config.material] +
  optionPrices.shell[config.shell] +
  optionPrices.legs[config.legs];

/** Assembly steps, listed top to bottom as shown in the Assembly card. */
export const assemblySteps = [
  { id: "cushions", label: "Back cushions" },
  { id: "seat", label: "Seat cushion" },
  { id: "shell", label: "Shell" },
  { id: "base", label: "Base" },
] as const;

export type AssemblyStepId = (typeof assemblySteps)[number]["id"];

/** Build order (bottom-up) and the delay in seconds before each part lands. */
export const assemblyTimeline: Record<AssemblyStepId, number> = {
  base: 0.1,
  shell: 0.55,
  seat: 1.0,
  cushions: 1.45,
};

export const ASSEMBLY_PART_DURATION = 0.7;

/** Layers of the 2D chair drawing. */
export type Chair2DLayer = "base" | "shell" | "cushions" | "seat";

/** Bottom-to-top paint order of the layers. */
export const chair2DLayers: { id: Chair2DLayer; label: string }[] = [
  { id: "base", label: "Base" },
  { id: "shell", label: "Shell" },
  { id: "cushions", label: "Back cushions" },
  { id: "seat", label: "Seat & arms" },
];

/**
 * Where every "Download" button goes: the Pricing section of this page
 * (the plugin is sold as a Pro version; Pricing leads on to checkout).
 */
export const PRICING_HREF = "#pricing";

/** Free plan: the plugin's WordPress.org page. */
export const FREE_PLAN_HREF = "https://wordpress.org/plugins/deviser-smart-product-configurator/";

/** The landing page, its live-demo page, and the WordPress demo embedded there. */
export const CONFIGURATOR_PATH = "/products/smart-product-configurator";
export const DEMO_PATH = `${CONFIGURATOR_PATH}/demo`;
export const DEMO_EMBED_URL = "https://tdcatalog.com/smart-product-configurator/demo/?cache=false";
