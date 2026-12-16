import type { MetaAdsCityPageData } from "./types";
import { hyderabadMetaAds } from "./hyderabad";
import { bangaloreMetaAds } from "./banglore";

export * from "./types";

/** Add new cities here: `chennai: chennaiMetaAds,` */
export const metaAdsCities: Record<string, MetaAdsCityPageData> = {
  hyderabad: hyderabadMetaAds,
  bangalore: bangaloreMetaAds,
};

export { hyderabadMetaAds, bangaloreMetaAds };
