import { inject, Injectable } from '@angular/core';
import { Api } from '../global/api';
import { AllLookupResponse, LookupData, LookupResponse } from '../../models/lookups/lookpus.models';
import { map, Observable, shareReplay } from 'rxjs';
import {
  ALL_LOOKUPS_API_URL,
  BANKS_LOOKUPS_API_URL,
  BASE_LOOKUPS_API_URL,
  HOZEH_FALIYAT_LOOKUPS_API_URL,
  HOZEH_TAKHASOSI_LOOKUPS_API_URL,
  JENSIYAT_LOOKUPS_API_URL,
  LAHN_NEGARESH_LOOKUPS_API_URL,
  NOE_MOKHATAB_LOOKUPS_API_URL,
  NOE_PASOKH_TIKET_LOOKUPS_API_URL,
  NOE_TIKET_LOOKUPS_API_URL,
  ORDER_LEVELS_LOOKUPS_API_URL,
  PAYMENT_TYPES_LOOKUPS_API_URL,
  RADEH_SENI_LOOKUPS_API_URL,
  SATH_DARAMADI_LOOKUPS_API_URL,
  SOCIAL_LOOKUPS_API_URL, 
  TAHSILAT_LOOKUPS_API_URL,
  TRANSACTION_TYPES_LOOKUPS_API_URL,
  VAZIYAT_TIKET_LOOKUPS_API_URL,
  ZABAN_LOOKUPS_API_URL,
  KEYFIAT_NEVESHTEH_LOOKUPS_API_URL,
  ZAMAN_TAHVIL_LOOKUPS_API_URL,
  NOE_MOHTAVA_LOOKUPS_API_URL,
} from '../../constants/lookups/lookups.constanrs';

@Injectable({
  providedIn: 'root',
})
export class Lookups {

  private api = inject(Api);

 private fetchLookup(path: string): Observable<LookupData> {
  return this.api
    .$get<LookupResponse>(`${BASE_LOOKUPS_API_URL}/${path}`)
    .pipe(
      map(({ data }) => data),
      shareReplay({ bufferSize: 1, refCount: false })
    );
  }

  $allLookups = () =>
   this.api
    .$get<AllLookupResponse>(ALL_LOOKUPS_API_URL)
    .pipe(
      map(res => res.data),
      shareReplay({ bufferSize: 1, refCount: false })
    );

  $hozehFaliyat = this.fetchLookup(HOZEH_FALIYAT_LOOKUPS_API_URL);
  $hozehTakhasosi = this.fetchLookup(HOZEH_TAKHASOSI_LOOKUPS_API_URL);
  $zaban = this.fetchLookup(ZABAN_LOOKUPS_API_URL);
  $noeMokhatab = this.fetchLookup(NOE_MOKHATAB_LOOKUPS_API_URL);
  $lahnNegaresh = this.fetchLookup(LAHN_NEGARESH_LOOKUPS_API_URL);
  $jensiyat = this.fetchLookup(JENSIYAT_LOOKUPS_API_URL);
  $radeSeni = this.fetchLookup(RADEH_SENI_LOOKUPS_API_URL);
  $tahsilat = this.fetchLookup(TAHSILAT_LOOKUPS_API_URL);
  $sathDaramadi = this.fetchLookup(SATH_DARAMADI_LOOKUPS_API_URL);
  $social = this.fetchLookup(SOCIAL_LOOKUPS_API_URL);
  $transactionTypes = this.fetchLookup(TRANSACTION_TYPES_LOOKUPS_API_URL);
  $paymentTypes = this.fetchLookup(PAYMENT_TYPES_LOOKUPS_API_URL);
  $banks = this.fetchLookup(BANKS_LOOKUPS_API_URL);
  $orderLevels = this.fetchLookup(ORDER_LEVELS_LOOKUPS_API_URL);
  $noeTiket = this.fetchLookup(NOE_TIKET_LOOKUPS_API_URL);
  $noePasokhTiket = this.fetchLookup(NOE_PASOKH_TIKET_LOOKUPS_API_URL);
  $vaziyatTiket = this.fetchLookup(VAZIYAT_TIKET_LOOKUPS_API_URL);
  $keyfiatNeveshteh = this.fetchLookup(KEYFIAT_NEVESHTEH_LOOKUPS_API_URL);
  $zamanTahvil = this.fetchLookup(ZAMAN_TAHVIL_LOOKUPS_API_URL);
  $noeMohtava = this.fetchLookup(NOE_MOHTAVA_LOOKUPS_API_URL);
}
