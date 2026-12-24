// lib/api.ts: tiny fetch helper for the Express API.
// `credentials: "include"` sends the Better Auth login cookie to the API.

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    credentials: "include",
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(res.status, body.error ?? "কিছু একটা সমস্যা হয়েছে।");
  }
  return res.status === 204 ? (undefined as T) : res.json();
}
