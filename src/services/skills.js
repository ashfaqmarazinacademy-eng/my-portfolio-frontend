
import { strapiFetch } from "./strapi";

export function getSkills() {
  return strapiFetch("skills");
}
