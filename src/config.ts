// Set EXPO_PUBLIC_BACKEND_URL in your .env or eas.json env vars.
// For local dev: use your machine's LAN IP, e.g. http://192.168.1.x:3001
// For production: your Cloud Run URL
export const BACKEND_URL =
  process.env.EXPO_PUBLIC_BACKEND_URL ?? "http://localhost:3001";

export const COLORS = {
  accent: "#00f5d4",
  accent2: "#7b2fff",
  bg: "#060c14",
  surface: "rgba(6, 20, 38, 0.92)",
  border: "rgba(0, 245, 212, 0.25)",
  text: "#e0f4ff",
  textDim: "rgba(224, 244, 255, 0.55)",
  danger: "#ff4c6a",
};
