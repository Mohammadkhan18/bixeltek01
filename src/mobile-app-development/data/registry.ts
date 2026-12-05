import type { PageData } from "./types";
import hyderabadMobileAppData from "./hyderabad-mobile-app.data";

export interface CityServiceRouteEntry {
  country: string;
  city: string;
  service: string;
  template?: string;
  data: PageData;
}

export const CITY_SERVICE_ROUTES: CityServiceRouteEntry[] = [
  {
    country: "india",
    city: "hyderabad",
    service: "mobile-app-development",
    template: "consult-build",
    data: hyderabadMobileAppData,
  },
];

export function findCityServiceRoute(
  country: string,
  city: string,
  service: string
): CityServiceRouteEntry | undefined {
  const c = country.toLowerCase();
  const ct = city.toLowerCase();
  const s = service.toLowerCase();
  return CITY_SERVICE_ROUTES.find(
    (entry) => entry.country === c && entry.city === ct && entry.service === s
  );
}
