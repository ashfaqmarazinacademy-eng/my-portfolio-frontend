
import { strapiFetch } from "./strapi";

export function getServices() {
  return strapiFetch("services");
}
