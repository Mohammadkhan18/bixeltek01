import type { MetaAdsCityPageData } from "./types";
import { hyderabadMetaAds } from "./hyderabad";

export * from "./types";

/** Add new cities here: `chennai: chennaiMetaAds,` */
export const metaAdsCities: Record<string, MetaAdsCityPageData> = {
  hyderabad: hyderabadMetaAds,
};

export { hyderabadMetaAds };
