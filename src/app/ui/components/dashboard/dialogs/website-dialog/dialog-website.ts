import { ChangeDetectionStrategy, Component, inject, input, model, OnInit, output, signal } from '@angular/core';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateWebsiteBody } from '../../../../../logic/models/websites/websites-api.models';
import { Lookups } from '../../../../../logic/services/lookups/lookups';
import { FileSelector } from '../../../../directives/file-selector';
import { FileSelectionDirectiveOutput } from '../../../../../logic/models/global/file.models';
import { toSignal } from '@angular/core/rxjs-interop';
import { SOCIAL_OPTIONS } from '../../../../../logic/constants/global/lookups.constants';
import { stringifyWebstiesSocialLinks } from '../../../../../logic/utility/websites/websites.utl';
@Component({
  selector: 'app-dialog-website',
  imports: [
    FloatLabelModule,
    InputTextModule,
    SelectModule,
    ReactiveFormsModule,
    FileSelector

],
  templateUrl: './dialog-website.html',
  styleUrl: './dialog-website.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogWebsite {
  // srvices
  lookups = inject(Lookups);
  private fb = inject(FormBuilder);
  // lookupt
   L = toSignal(this.lookups.$allLookups());
  // ui
  closeDialog(e: any) {
    if (e.target.id === 'container' && !this.loading()) {
      this.close.emit()
    }
  }
  close = output<void>();
  state = signal<1| 2>(1);
  localUrl = signal<null | string>(null);
  loading = input<boolean>();
  // form
  form = this.fb.group({
  Name_Website: this.fb.nonNullable.control('', Validators.required),
  Url_Websit: this.fb.nonNullable.control('', Validators.required),
  ImageFile: this.fb.control<File | null>(null, Validators.required),
  Color_Code: this.fb.nonNullable.control('#46FF77', Validators.required),
  T_L_Hozeh_Faliyat_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Hozeh_Takhasosi_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Zaban_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Noe_MoKhatab_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Lahn_Negaresh_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Radeh_Seni_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Tahsilat_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Jensiyat_Id: this.fb.nonNullable.control(0, Validators.required),
  T_L_Mokhatab_Sathe_Daramad_Id: this.fb.nonNullable.control(0, Validators.required),
  Tozihat: this.fb.nonNullable.control(''),
  SocialLinks: this.fb.nonNullable.array(
    SOCIAL_OPTIONS.map(s =>
      this.fb.nonNullable.group({
        id: this.fb.nonNullable.control(s.id),
        account_social_url: this.fb.nonNullable.control('')
      })
    )
  )
  });
  get colorCode() {
    return this.form.controls.Color_Code
  }
  setColorCode(color: string) {
    this.colorCode.setValue(color);
  }
  setWebsitePhoto(outPut: FileSelectionDirectiveOutput) {
    this.localUrl.set(outPut.url);
    this.form.controls.ImageFile.setValue(outPut.file);
  }
  submit() {
    const raw = this.form.getRawValue();
    const body: CreateWebsiteBody = stringifyWebstiesSocialLinks(raw);
    this.emitValue.emit(body);
  }
  emitValue = output<CreateWebsiteBody>();
}
