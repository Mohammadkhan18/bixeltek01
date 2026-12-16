import type { MetaAdsCityPageData } from "./types";
import { hyderabadMetaAds } from "./hyderabad";
import { bangaloreMetaAds } from "./banglore";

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
  {
    country: "india",
    city: "bangalore",
    service: "meta-ads",
    data: bangaloreMetaAds,
  },
  {
    country: "india",
    city: "banglore",
    service: "meta-ads",
    data: bangaloreMetaAds,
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
