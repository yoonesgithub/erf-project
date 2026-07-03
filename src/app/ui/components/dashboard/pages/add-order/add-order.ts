import { Component, computed, inject, signal } from '@angular/core';
import { BreadCrumb, BreadCrumbLink } from '../../../global/bread-crumb/bread-crumb';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CurrencyPipe } from '@angular/common';
import { FileSelector } from '../../../../directives/file-selector';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Lookups } from '../../../../../logic/services/lookups/lookups';
import { DASHBOARD_ROUTER_ADD_ORDER_PATH, DASHBOARD_ROUTER_BASE_PATH } from '../../../../../logic/constants/dashboard/dashboard-routes.consts';
import { RialTomanPipe } from '../../../../../logic/pipes/global/rial-toman.pipe';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, startWith } from 'rxjs';
import { Website } from '../../../../../logic/services/websites/website';
import { WebsiteItem } from '../../../../../logic/models/websites/websites-api.models';
import { FileSelectionDirectiveOutput } from '../../../../../logic/models/global/file.models';
import { Orders } from '../../../../../logic/services/orders/orders';
import { FileItem } from "../../../global/file-item/file-item";
import { ApiUrlPipe } from '../../../../../logic/pipes/global/api-url.pipe';

@Component({
  selector: 'app-add-order',
  imports: [
    BreadCrumb,
    FloatLabelModule,
    InputTextModule,
    SelectModule,
    InputNumberModule,
    RialTomanPipe,
    CurrencyPipe,
    FileSelector,
    ReactiveFormsModule,
    FileItem,
    ApiUrlPipe
],
  templateUrl: './add-order.html',
  styleUrl: './add-order.scss',
})
export class AddOrder {
  // services
  private readonly fb = inject(FormBuilder);
  private readonly lookups = inject(Lookups);
  private websiteService = inject(Website);
  private orders = inject(Orders);
  // link
    readonly bradCrumbLinks: BreadCrumbLink[] = [
    {
      title: 'داشبورد',
      link: `/${DASHBOARD_ROUTER_BASE_PATH}`
    },
    {
      title: 'ثبت سفارش تولید محتوا',
      link: DASHBOARD_ROUTER_ADD_ORDER_PATH
    }
  ];
  websites = toSignal(this.websiteService.$getList({pageNumber: 1, pageSize: 100}).pipe(map(res => res.data.data)));
  zamanTahvilLookups = toSignal(this.lookups.$zamanTahvil);
  zabanHaLookups = toSignal(this.lookups.$zaban);
  keyfiatLookups = toSignal(this.lookups.$keyfiatNeveshteh);
  noeMohtavaLookups = toSignal(this.lookups.$noeMohtava);
  readonly form = this.fb.group({
    T_L_Keyfiat_Neveshteh_Id: this.fb.nonNullable.control(-1, {
      validators: [Validators.required, Validators.min(1)],
    }),
    T_L_Zaban_Id: this.fb.nonNullable.control(-1, {
      validators: [Validators.required, Validators.min(1)],
    }),
    T_User_Website_Id: this.fb.nonNullable.control(-1, {
      validators: [Validators.required, Validators.min(1)],
    }),
    T_L_Zaman_Tahvil_Id: this.fb.nonNullable.control(-1, {
      validators: [Validators.required, Validators.min(1)],
    }),
    T_L_Noe_Mohtava_Id: this.fb.nonNullable.control(-1, {
      validators: [Validators.required, Validators.min(1)],
    }),

    Min_Kalameh_Dar_Mohtava: this.fb.nonNullable.control(500, {
      validators: [Validators.required, Validators.min(200)],
    }),
    Max_Kalameh_Dar_Mohtava: this.fb.nonNullable.control(700, {
      validators: [Validators.required, Validators.min(200)],
    }),

    Onvan_Mohtava: this.fb.nonNullable.control('', {
      validators: [Validators.required, Validators.minLength(2)],
    }),
    Onvan_Kalamat_Kilidi: this.fb.nonNullable.control('', {
      validators: [Validators.required],
    }),
    Tozihat: this.fb.nonNullable.control(''),
    Meta_Titel: this.fb.nonNullable.control(''),
    Meta_Description: this.fb.nonNullable.control(''),
    Onvan_Ya_Kalamat_Fari: this.fb.nonNullable.control(''),
    File: this.fb.control<File | null>(null),
  });

  readonly formValue = toSignal(
    this.form.valueChanges.pipe(startWith(this.form.getRawValue())),
    { initialValue: this.form.getRawValue() }
  );

  readonly file = this.form.controls.File;

  readonly selectedWebsite = computed(() => {
    const websiteId = this.formValue().T_User_Website_Id;

    if (!websiteId) return null;

    return this.websites()?.find(item => item.id === websiteId) ?? null;
  });

  readonly selectedWebsiteName = computed(() => {
    return this.selectedWebsite()?.name_Website ?? '';
  });

  readonly selectedWebsiteLogo = computed(() => {
    return this.selectedWebsite()?.logo_Url ?? '';
  });

  readonly onvanValue = computed(() => {
    return this.formValue().Onvan_Mohtava ?? '';
  });

  readonly minLengthValue = computed(() => {
    return this.formValue().Min_Kalameh_Dar_Mohtava ?? 200;
  });

  readonly maxLengthValue = computed(() => {
    return this.formValue().Max_Kalameh_Dar_Mohtava ?? 200;
  });

  readonly price = computed(() => {
    const max = this.maxLengthValue();

    if (max < 500) return 1_000_000;
    if (max < 800) return 2_000_000;
    return 3_000_000;
  });

  setFile(val: FileSelectionDirectiveOutput): void {
    this.file.setValue(val.file);
  }

  setMinMax(min: number, max: number): void {
    this.form.patchValue({
      Min_Kalameh_Dar_Mohtava: min,
      Max_Kalameh_Dar_Mohtava: max
    });
  }
  get websiteIdController() {
    return this.form.controls.T_User_Website_Id as FormControl
  }
  selectWebsite(websiteId: number) {
    this.websiteIdController.setValue(websiteId);
  }
  isWebsiteSelected = (websiteId: number) =>
    this.websiteIdController.value == websiteId;

   buying = signal<boolean>(false);
   buy(): void {
    this.buying.set(true);
    const body = this.form.getRawValue();
    this.orders.$buy({...body, BankId: 1}).subscribe({
      next: (res) => {
        this.buying.set(false);
        window.open(res.paymentUrl)
      }
    })
  }
}
