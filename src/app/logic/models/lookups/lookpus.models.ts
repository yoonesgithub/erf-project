import { ApiResponseTemplate } from "../api/api-global.models";

export type Lookup = {
  id: number,
  title: string
}

export type LookupData = Lookup[];

export type LookupResponse = ApiResponseTemplate<LookupData>;

export interface AllLookupsData {
  hozehFaliyat: Lookup[];
  hozehTakhasosi: Lookup[];
  zaban: Lookup[];
  noeMokhatab: Lookup[];
  lahnNegaresh: Lookup[];
  jensiyat: Lookup[];
  radehSeni: Lookup[];
  tahsilat: Lookup[];
  sathDaramadi: Lookup[];
  social: Lookup[];
}

export type AllLookupResponse = ApiResponseTemplate<AllLookupsData>;
