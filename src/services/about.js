import { strapiFetch } from "./strapi";

export function getAbout() {
  return strapiFetch("about");
}

