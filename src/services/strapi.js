
const STRAPI_URL = "http://localhost:1337";

export async function strapiFetch(endpoint) {
  const response = await fetch(
    `${STRAPI_URL}/api/${endpoint}`
  );

  if (!response.ok) {
    throw new Error(`Strapi error: ${response.status}`);
  }

  const result = await response.json();
  return result.data;
}

