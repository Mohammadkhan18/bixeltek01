import type { MetaAdsCityPageData } from "./types";
import { hyderabadMetaAds } from "./hyderabad";

export interface MetaAdsCityRouteEntry {
  country: string;
  city: string;
  service: string;
  data: MetaAdsCityPageData;
}

export const META_ADS_CITY_ROUTES: MetaAdsCityRouteEntry[] = [
  {
    country: "india",
    city: "hyderabad",
    service: "meta-ads",
    data: hyderabadMetaAds,
  },
];

export function findMetaAdsCityRoute(
  country: string,
  city: string,
  service: string
): MetaAdsCityRouteEntry | undefined {
  const c = country.toLowerCase();
  const ct = city.toLowerCase();
  const s = service.toLowerCase();
  return META_ADS_CITY_ROUTES.find(
    (entry) => entry.country === c && entry.city === ct && entry.service === s
  );
}
