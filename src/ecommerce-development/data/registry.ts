import type { EcommerceCityPage } from "../types";
import hyderabadEcommerce from "./hyderabad-ecommerce";

export interface EcommerceCityRouteEntry {
  country: string;
  city: string;
  service: string;
  data: EcommerceCityPage;
}

export const ECOMMERCE_CITY_ROUTES: EcommerceCityRouteEntry[] = [
  {
    country: "india",
    city: "hyderabad",
    service: "ecommerce-development",
    data: hyderabadEcommerce,
  },
];

export function findEcommerceCityRoute(
  country: string,
  city: string,
  service: string
): EcommerceCityRouteEntry | undefined {
  const c = country.toLowerCase();
  const ct = city.toLowerCase();
  const s = service.toLowerCase();
  return ECOMMERCE_CITY_ROUTES.find(
    (entry) => entry.country === c && entry.city === ct && entry.service === s
  );
}
