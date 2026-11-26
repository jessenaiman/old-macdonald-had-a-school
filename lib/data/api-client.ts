import "server-only";

/**
 * Optional local-dev client for curriculum-api (D-26).
 *
 * Production builds read exclusively from the published read-only JSON snapshot
 * (`data/curriculum-snapshot.json`). When `CURRICULUM_API_URL` is set locally
 * (e.g. `http://127.0.0.1:3001`), server callers can opt into live Postgres
 * queries via `fetchCurriculumApi`.
 */

export function getCurriculumApiBaseUrl(): string | null {
  const raw = process.env.CURRICULUM_API_URL?.trim();
  return raw ? raw.replace(/\/+$/, "") : null;
}

export async function fetchCurriculumApi<T>(pathname: string): Promise<T | null> {
  const baseUrl = getCurriculumApiBaseUrl();
  if (!baseUrl) return null;

  try {
    const res = await fetch(`${baseUrl}${pathname}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
