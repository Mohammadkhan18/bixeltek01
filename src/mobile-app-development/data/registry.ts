import type { PageData } from "./types";
import hyderabadMobileAppData from "./hyderabad-mobile-app.data";
import bangaloreMobileAppData from "./bangalore-mobile-app.data";
import riyadhMobileAppData from "./riyadh-mobile-app-development.data";
import dammamMobileAppData from "./dammam-mobile-app-development.data";
import khobarMobileAppData from "./khobar-mobile-app-development.data";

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
  {
    country: "india",
    city: "bangalore",
    service: "mobile-app-development",
    template: "consult-build",
    data: bangaloreMobileAppData,
  },
  {
    country: "india",
    city: "banglore",
    service: "mobile-app-development",
    template: "consult-build",
    data: bangaloreMobileAppData,
  },
  {
    country: "saudi-arabia",
    city: "riyadh",
    service: "mobile-app-development",
    template: "consult-build",
    data: riyadhMobileAppData,
  },
  {
    country: "saudi-arabia",
    city: "dammam",
    service: "mobile-app-development",
    template: "consult-build",
    data: dammamMobileAppData,
  },
  {
    country: "saudi-arabia",
    city: "khobar",
    service: "mobile-app-development",
    template: "consult-build",
    data: khobarMobileAppData,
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
