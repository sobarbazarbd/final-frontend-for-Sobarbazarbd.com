const localOrigin =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000";

// Never allow a production/preview Vercel bundle to call its own localhost.
// Local development continues to respect the local .env API origin.
export const API_ORIGIN =
  process.env.NODE_ENV === "production" ? "https://api.hetdcl.com" : localOrigin;

export const API_V1_ORIGIN = `${API_ORIGIN}/api/v1.0`;
