export interface Project {
  id: number;
  name: string;
  slug?: string | null;
  key_prefix: string;
  item_id: string;
  images: string[];
  description: string | null;
  starting_price: string | null;
  basic_plan_price?: string | null;
  basic_plan_price_usd?: string | null;
  strikethrough_price?: string | null;
  discount_percentage?: number | string | null;
  offer_tag: string | null;
  overall_rating: string;
  review_count: number;
  sales_count: number;
  button_label: string | null;
  landing_page_url: string | null;
  google_play_url?: string | null;
  apple_app_store_url?: string | null;
  category?: string | null;
}

interface ProjectsResponse {
  data: Project[];
}

interface ProjectResponse {
  data: Project;
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

export const getProjectSlug = (project: Project) =>
  project.slug?.trim() || String(project.id);

export const getProjectPath = (project: Project) =>
  `/products/${encodeURIComponent(getProjectSlug(project))}`;

/** One compare page for every product; the link says which product is chosen. */
export const getComparePath = (slug: string) => `/products/compare?product=${encodeURIComponent(slug)}`;

// The Configurator compares its plans on its own page, so it isn't a choice on the shared one
export const CONFIGURATOR_SLUG = "deviser-product-configurator";
export const CONFIGURATOR_COMPARE_PATH = "/products/smart-product-configurator#compare";

export async function getProjects(signal?: AbortSignal): Promise<Project[]> {
  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${apiBaseUrl}/api/projects`, {
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Unable to load products (${response.status}).`);
  }

  const payload = (await response.json()) as ProjectsResponse;

  if (!Array.isArray(payload.data)) {
    throw new Error("The products API returned an invalid response.");
  }

  return payload.data;
}

export async function getProject(
  identifier: string | number,
  signal?: AbortSignal,
): Promise<Project> {
  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const normalizedIdentifier = String(identifier).trim();

  // The API currently exposes slugs in the catalogue response, while its
  // single-product route still uses a numeric ID. Resolve public slug URLs
  // from the catalogue without leaking the internal ID into the browser URL.
  if (!/^\d+$/.test(normalizedIdentifier)) {
    const projects = await getProjects(signal);
    const project = projects.find(
      (item) => item.slug?.trim() === normalizedIdentifier,
    );

    if (!project) throw new Error("Product not found.");
    return project;
  }

  const response = await fetch(
    `${apiBaseUrl}/api/projects/${encodeURIComponent(normalizedIdentifier)}`,
    {
      headers: { Accept: "application/json" },
      signal,
    },
  );

  if (response.status === 404) {
    throw new Error("Product not found.");
  }

  if (!response.ok) {
    throw new Error(`Unable to load product (${response.status}).`);
  }

  const payload = (await response.json()) as ProjectResponse;

  if (!payload.data || typeof payload.data !== "object") {
    throw new Error("The product API returned an invalid response.");
  }

  return payload.data;
}
