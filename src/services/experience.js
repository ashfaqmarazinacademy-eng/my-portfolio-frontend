
import { strapiFetch } from "./strapi";

export function getExperience() {
  return strapiFetch("experiences");
}
