import { useEffect, useState } from "react";

interface CareerOpening {
  id: number;
  slug: string;
  title: string;
  location: string;
  jobType: string;
  experience: string;
  shortDescription: string;
  link: string;
  content?: string;
  tags?: { id: number; name: string; slug: string }[];
  sectionsEnabled?: boolean;
  sections?: {
    responsibilities: string;
    requirements: string;
    preferredQualifications: string;
    note: string;
  };
}

const endpoint = import.meta.env.VITE_CAREERS_API_URL ||
  "/blog/wp-json/careers/v1/jobs";

function isCareerOpening(value: unknown): value is CareerOpening {
  if (!value || typeof value !== "object") return false;
  const job = value as Record<string, unknown>;
  if (job.tags !== undefined && (!Array.isArray(job.tags) || !job.tags.every((tag: unknown) => {
    if (!tag || typeof tag !== "object") return false;
    const item = tag as Record<string, unknown>;
    return typeof item.id === "number" && typeof item.name === "string" && typeof item.slug === "string";
  }))) return false;
  if (job.sectionsEnabled !== undefined && typeof job.sectionsEnabled !== "boolean") return false;
  if (job.sections !== undefined) {
    if (!job.sections || typeof job.sections !== "object") return false;
    const sections = job.sections as Record<string, unknown>;
    if (!["responsibilities", "requirements", "preferredQualifications", "note"].every((key) => typeof sections[key] === "string")) return false;
  }
  if (job.sectionsEnabled && !job.sections) return false;
  return typeof job.id === "number" &&
    ["slug", "title", "location", "jobType", "experience", "shortDescription", "link"]
      .every((field) => typeof job[field] === "string") &&
    /^\/careers\/[^/?#]+$/.test(String(job.link));
}

export function useCareerOpenings(slug?: string) {
  const [result, setResult] = useState<{
    key: string; jobs: CareerOpening[]; error: string;
  } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const requestPath = slug
    ? `${endpoint}${endpoint.includes("?") ? "&" : "?"}slug=${encodeURIComponent(slug)}`
    : endpoint;
  const key = `${requestPath}:${attempt}`;

  useEffect(() => {
    const controller = new AbortController();
    let disposed = false;
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    async function loadJobs() {
      try {
        const response = await fetch(requestPath, {
          signal: controller.signal,
          cache: "no-store",
          credentials: "omit",
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Careers API request failed");
        const data: unknown = await response.json();
        if (!Array.isArray(data) || !data.every(isCareerOpening) ||
            (slug && data.some((job) => typeof job.content !== "string"))) {
          throw new Error("Invalid careers API response");
        }
        if (!disposed) setResult({ key, jobs: data, error: "" });
      } catch {
        if (!disposed) {
          setResult({ key, jobs: [], error: "We couldn't load current openings. Please try again." });
        }
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void loadJobs();
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [key, requestPath, slug]);

  const retry = () => {
    setAttempt((previous) => previous + 1);
  };

  const current = result?.key === key ? result : null;
  return { jobs: current?.jobs ?? [], loading: !current, error: current?.error ?? "", retry };
}
