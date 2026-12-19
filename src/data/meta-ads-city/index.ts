import type { MetaAdsCityPageData } from "./types";
import { hyderabadMetaAds } from "./hyderabad";
import { bangaloreMetaAds } from "./banglore";
import { riyadhMetaAds } from "./riyadh";
import { dammamMetaAds } from "./dammam";
import { khobarMetaAds } from "./khobar";
import { jeddahMetaAds } from "./jeddah";
import { torontoMetaAds } from "./toronto";
import { vancouverMetaAds } from "./vancouver";
import { mississaugaMetaAds } from "./mississauga";

export * from "./types";

/** Add new cities here: `chennai: chennaiMetaAds,` */
export const metaAdsCities: Record<string, MetaAdsCityPageData> = {
  hyderabad: hyderabadMetaAds,
  bangalore: bangaloreMetaAds,
  riyadh: riyadhMetaAds,
  dammam: dammamMetaAds,
  khobar: khobarMetaAds,
  jeddah: jeddahMetaAds,
  toronto: torontoMetaAds,
  mississauga: mississaugaMetaAds,
  vancouver: vancouverMetaAds,
};

export {
  hyderabadMetaAds,
  bangaloreMetaAds,
  riyadhMetaAds,
  dammamMetaAds,
  khobarMetaAds,
  jeddahMetaAds,
  torontoMetaAds,
  mississaugaMetaAds,
  vancouverMetaAds,
};
