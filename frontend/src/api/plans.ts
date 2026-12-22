import { getProjects } from "./projects";

export interface PlanFeature {
  id: number;
  name: string;
  sort_order?: number;
}

export interface SubscriptionPlan {
  id: number;
  plan_name: string;
  plan_price: string;
  plan_price_usd?: string | null;
  plan_duration: number;
  domain_limit: number;
  features?: Array<PlanFeature | string>;
  project: {
    id: number;
    name: string;
    item_id: string;
  };
}

interface PlansResponse {
  data: SubscriptionPlan[];
}

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

export async function getPlans(signal?: AbortSignal): Promise<SubscriptionPlan[]> {
  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(`${apiBaseUrl}/api/plans`, {
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Unable to load plans (${response.status}).`);
  }

  const payload = (await response.json()) as PlansResponse;

  if (!Array.isArray(payload.data)) {
    throw new Error("The plans API returned an invalid response.");
  }

  return payload.data;
}

export async function getProjectPlans(
  projectId: string | number,
  signal?: AbortSignal,
): Promise<SubscriptionPlan[]> {
  if (!apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }

  const response = await fetch(
    `${apiBaseUrl}/api/projects/${encodeURIComponent(String(projectId))}/plans`,
    {
      headers: { Accept: "application/json" },
      signal,
    },
  );

  if (response.status === 404) {
    throw new Error("Product plans not found.");
  }

  if (!response.ok) {
    throw new Error(`Unable to load product plans (${response.status}).`);
  }

  const payload = (await response.json()) as PlansResponse;

  if (!Array.isArray(payload.data)) {
    throw new Error("The product plans API returned an invalid response.");
  }

  return payload.data;
}

let configuratorPlansRequest: Promise<SubscriptionPlan[]> | null = null;

/** The pricing cards and the compare table load at the same time, so they share one request. */
export async function getConfiguratorPlans(signal?: AbortSignal): Promise<SubscriptionPlan[]> {
  configuratorPlansRequest ??= (async () => {
    const project = (await getProjects()).find((item) => item.key_prefix === "DPCON");
    if (!project) throw new Error("Configurator product not found.");
    return getProjectPlans(project.id);
  })().finally(() => {
    configuratorPlansRequest = null;
  });
  const plans = await configuratorPlansRequest;
  signal?.throwIfAborted();
  return plans;
}
