import type { APIRoute } from "astro";

export const prerender = false;

const UPSTREAM = "https://booking.odeva.app/graphql";

export const POST: APIRoute = async ({ request }) => {
  const body = await request.text();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const apiKey = import.meta.env.ODEVA_API_KEY;
  if (apiKey) {
    headers["X-Api-Key"] = apiKey;
  }

  const upstream = await fetch(UPSTREAM, {
    method: "POST",
    headers,
    body,
  });

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("Content-Type") ?? "application/json",
    },
  });
};
