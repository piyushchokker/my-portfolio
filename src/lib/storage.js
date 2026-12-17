import { getValidAccessToken, refreshAccessToken } from "./api";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export async function uploadPortfolioImage(blob) {
  let token = await getValidAccessToken();
  if (!token) throw new Error("Your admin session has expired. Please log in again.");
  if (!supabaseUrl || !publishableKey) throw new Error("Supabase Storage is not configured.");

  const filePath = `posts/${crypto.randomUUID()}-${Date.now()}.jpg`;
  const upload = (accessToken) => fetch(`${supabaseUrl}/storage/v1/object/portfolio-media/${filePath}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      apikey: publishableKey,
      "Content-Type": blob.type || "image/jpeg",
      "x-upsert": "false"
    },
    body: blob
  });

  let response = await upload(token);

  // Handle a token expiring between the preflight check and the upload.
  if (response.status === 401 || response.status === 403) {
    token = await refreshAccessToken();
    if (!token) throw new Error("Your admin session has expired. Please log in again.");
    response = await upload(token);
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || body.error || "Image upload failed");
  }

  return `${supabaseUrl}/storage/v1/object/public/portfolio-media/${filePath}`;
}
