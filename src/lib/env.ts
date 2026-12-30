export function isDemoDataEnabled(): boolean {
  return process.env.NEXT_PUBLIC_SHOW_DEMO_DATA === "true";
}

export const siteConfig = {
  name: "DriveYaar",
  tagline: "Your Road. Your Confidence.",
  taglineFa: "مسیر شما. اعتماد شما.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://driveyaar.com",
  city: "تهران",
} as const;