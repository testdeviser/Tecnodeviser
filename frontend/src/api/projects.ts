export interface Project {
  id: number;
  name: string;
  key_prefix: string;
  item_id: string;
  images: string[];
  description: string | null;
  starting_price: string | null;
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
  id: string | number,
  signal?: AbortSignal,
): Promise<Project> {
  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(
    `${apiBaseUrl}/api/projects/${encodeURIComponent(String(id))}`,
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
