/**
 * Map integration boundary — configure a provider when credentials are available.
 * Prefer an Iran-appropriate provider in production (not assumed to be Google Maps).
 */

export type MapProviderId = "none" | "neshan" | "mapir" | "google";

export type MapProviderConfig = {
  provider: MapProviderId;
  apiKey?: string;
};

export function resolveMapProvider(): MapProviderConfig {
  const provider = (process.env.NEXT_PUBLIC_MAP_PROVIDER ?? "none") as MapProviderId;
  const apiKey = process.env.NEXT_PUBLIC_MAP_API_KEY;

  if (provider !== "none" && !apiKey) {
    return { provider: "none" };
  }

  return { provider, apiKey };
}