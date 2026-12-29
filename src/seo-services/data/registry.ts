import type { SeoCityData } from "../seo-types";
import { seoHyderabadData } from "./hyderabad-seo";
import { seoBangaloreData } from "./bangalore-seo";
import { seoChennaiData } from "./chennai-seo";
import { seoDelhiData } from "./delhi-seo";
import { seoMumbaiData } from "./mumbai-seo";
import { seoPuneData } from "./pune-seo";
import { seoRiyadhData } from "./riyadh-seo";
import { seoJeddahData } from "./jeddah-seo";
import { seoDammamData } from "./dammam-seo";
import { seoAlKhobarData } from "./al-khobar-seo";
import { seoTorontoData } from "./toronto-seo";
import { seoVancouverData } from "./vancouver-seo";
import { seoMississaugaData } from "./mississuaga-seo";

export interface SeoCityRouteEntry {
  country: string;
  city: string;
  service: string;
  data: SeoCityData;
}

export const SEO_CITY_ROUTES: SeoCityRouteEntry[] = [
  {
    country: "india",
    city: "hyderabad",
    service: "seo",
    data: seoHyderabadData,
  },
  {
    country: "india",
    city: "bangalore",
    service: "seo",
    data: seoBangaloreData,
  },
  {
    country: "india",
    city: "chennai",
    service: "seo",
    data: seoChennaiData,
  },
  {
    country: "india",
    city: "delhi",
    service: "seo",
    data: seoDelhiData,
  },
  {
    country: "india",
    city: "mumbai",
    service: "seo",
    data: seoMumbaiData,
  },
  {
    country: "india",
    city: "pune",
    service: "seo",
    data: seoPuneData,
  },
  {
    country: "saudi-arabia",
    city: "riyadh",
    service: "seo",
    data: seoRiyadhData,
  },
  {
    country: "saudi-arabia",
    city: "jeddah",
    service: "seo",
    data: seoJeddahData,
  },
  {
    country: "saudi-arabia",
    city: "dammam",
    service: "seo",
    data: seoDammamData,
  },
  {
    country: "saudi-arabia",
    city: "al-khobar",
    service: "seo",
    data: seoAlKhobarData,
  },
  {
    country: "canada",
    city: "toronto",
    service: "seo",
    data: seoTorontoData,
  },
  {
    country: "canada",
    city: "vancouver",
    service: "seo",
    data: seoVancouverData,
  },
  {
    country: "canada",
    city: "mississauga",
    service: "seo",
    data: seoMississaugaData,
  },
];

export function findSeoCityRoute(
  country: string,
  city: string,
  service: string
): SeoCityRouteEntry | undefined {
  return SEO_CITY_ROUTES.find(
    (entry) =>
      entry.country === country.toLowerCase() &&
      entry.city === city.toLowerCase() &&
      entry.service === service.toLowerCase()
  );
}
