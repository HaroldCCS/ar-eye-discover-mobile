import { BACKEND_URL } from "../config";

export interface ModelInfo {
  uid: string;
  name: string;
  thumbnailUrl: string | null;
  proxyUrl: string;
}

export interface IdentifyResult {
  object: string;
  description: string;
  model: ModelInfo | null;
  fromCache: boolean;
}

/**
 * Send a base64 JPEG frame to the backend and get object identification.
 */
export async function identifyObject(
  base64Image: string
): Promise<IdentifyResult> {
  const response = await fetch(`${BACKEND_URL}/identify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image: base64Image, mediaType: "image/jpeg" }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error((err as any).error ?? `Server error ${response.status}`);
  }

  return response.json();
}

/**
 * Full URL for the GLB proxy endpoint.
 */
export function modelProxyUrl(uid: string): string {
  return `${BACKEND_URL}/model-proxy/${uid}`;
}
