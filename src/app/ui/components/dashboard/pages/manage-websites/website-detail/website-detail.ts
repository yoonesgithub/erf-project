import { ChangeDetectionStrategy, Component, effect, inject, OnInit, signal, untracked } from '@angular/core';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ActivatedRouteHelper } from '../../../../../../logic/services/global/activated-route-helper';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WebsiteDetailData, UpdateWebsiteBody } from '../../../../../../logic/models/websites/websites-api.models';
import { SOCIALS } from '../../../../../../logic/constants/lookups/lookups.constanrs';
import { Lookups } from '../../../../../../logic/services/lookups/lookups';
import { FileSelector } from '../../../../../directives/file-selector';
import { FileSelectionDirectiveOutput } from '../../../../../../logic/models/global/file.models';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { stringifyWebstiesSocialLinks } from '../../../../../../logic/utility/websites/websites.utl';
import { SmartLinkPipe } from '../../../../../../logic/pipes/global/smart-link.pipe';
import { Website } from '../../../../../../logic/services/websites/website';
import { Notif } from '../../../../../../logic/services/global/notif';
type state = 'sefaresh' | 'setting';
@Component({
  selector: 'app-website-detail',
  imports: [
    FloatLabelModule,
    InputTextModule,
    SelectModule,
    ReactiveFormsModule,
    FileSelector,
    RouterLink,
    SmartLinkPipe
],
  templateUrl: './website-detail.html',
  styleUrl: './website-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    ActivatedRouteHelper,
  ]
})
export class WebsiteDetail {
  // services
    private websiteService = inject(Website);
    private notif = inject(Notif);
    lookups = inject(Lookups);
    private ARH = inject(ActivatedRouteHelper);
    private fb = inject(FormBuilder);
  // ==========================

   // resolver data
  data = this.ARH.resolverDataComputed<WebsiteDetailData>('website');
  state = signal<state>('sefaresh');
  // ===============================================================
  //  form
  form = this.fb.group({
  id: this.fb.nonNullable.control<number>(-1, Validators.required),
  Name_Website: this.fb.nonNullable.control('', Validators.required),
  Url_Websit: this.fb.nonNullable.control('', Validators.required),
  ImageFile: this.fb.control<File | null>(null),
  Color_Code: this.fb.nonNullable.control('#46FF77', Validators.required),
  T_L_Hozeh_Faliyat_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Hozeh_Takhasosi_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Zaban_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Noe_MoKhatab_Id: this.fb.nonNullable.control(0),
  T_L_Lahn_Negaresh_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Radeh_Seni_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Tahsilat_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Jensiyat_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Mokhatab_Sathe_Daramad_Id: this.fb.nonNullable.control(0, Validators.required),
  Tozihat: this.fb.nonNullable.control(''),
  SocialLinks: this.fb.nonNullable.array(
    SOCIALS.map(s =>
      this.fb.nonNullable.group({
        id: this.fb.nonNullable.control(s.id),
        account_social_url: this.fb.nonNullable.control('')
      })
    )
  )
  });
  private patchSocialLinks(data: Array<{ id: number; account_social_url: string }>) {
  const map = new Map(data.map(x => [x.id, x.account_social_url]));
  this.form.controls.SocialLinks.controls.forEach(ctrl => {
    const id = ctrl.controls.id.value;
    const url = map.get(id) ?? '';
    ctrl.patchValue({ account_social_url: url });
  });

  }
  patchFormOnWebsite = effect(() => {
  const w = this.data();
  if (!w) return;
  untracked(() => {
    this.localUrl.set(w.logo_Url)
    this.form.patchValue({
      id: w.id,
      Name_Website: w.name_Website ?? '',
      Url_Websit: w.url_Websit ?? '',
      ImageFile: null,
      Color_Code: w.color_Code ?? '',
      T_L_Hozeh_Faliyat_Id: w.t_L_Hozeh_Faliyat_Id ?? 0,
      T_L_Hozeh_Takhasosi_Id: w.t_L_Hozeh_Takhasosi_Id ?? 0,
      T_L_Zaban_Id: w.t_L_Zaban_Id ?? 0,
      T_L_Noe_MoKhatab_Id: w.t_L_Noe_MoKhatab_Id ?? 0,
      T_L_Lahn_Negaresh_Id: w.t_L_Lahn_Negaresh_Id ?? 0,
      T_L_Radeh_Seni_Id: w.t_L_Radeh_Seni_Id ?? 0,
      T_L_Tahsilat_Id: w.t_L_Tahsilat_Id ?? 0,
      T_L_Jensiyat_Id: w.t_L_Jensiyat_Id ?? 0,
      T_L_Mokhatab_Sathe_Daramad_Id: w.t_L_Mokhatab_Sathe_Daramad_Id ?? 0,
      Tozihat: w.tozihat ?? ''
    });
    this.patchSocialLinks(w.socialRequestDtos ?? []);
    this.form.markAsPristine();
  });
  });
    localUrl = signal<null | string>(null);
    setWebsitePhoto(outPut: FileSelectionDirectiveOutput) {
      this.localUrl.set(outPut.url);
      this.form.controls.ImageFile.setValue(outPut.file);
      this.form.markAsDirty();
    }
    setColor(color: string) {
      this.form.controls.Color_Code.setValue(color);
      this.form.markAsDirty();
    }
// ===============================================================
  L = toSignal(this.lookups.$allLookups())
  readonly updating = signal<boolean>(false);
  update() {
    const raw = this.form.getRawValue();
    const body: UpdateWebsiteBody = stringifyWebstiesSocialLinks(raw) as UpdateWebsiteBody;
    this.updating.set(true);
    this.websiteService.$put(body).subscribe({
      next: () => {
        this.form.markAsPristine;
        this.updating.set(false);
        this.notif.success('عملیات موفق', 'اطلاعات وبسایت با موفقیت ویرایش شد');
      },
      error: () => {
        this.updating.set(false);
      }
    })
  }

  // ui
  addOrderLink = []
}
