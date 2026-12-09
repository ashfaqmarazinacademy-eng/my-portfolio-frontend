
const STRAPI_URL = import.meta.env.VITE_STRAPI_URL;

export async function strapiFetch(endpoint) {
  const response = await fetch(`${STRAPI_URL}/api/${endpoint}`);

  if (!response.ok) {
    throw new Error(`Strapi API error: ${response.status}`);
  }

  const result = await response.json();
  return result.data;
}
