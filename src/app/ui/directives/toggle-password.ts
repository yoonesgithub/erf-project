import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appTogglePassword]'
})
export class TogglePassword {

  @Input('appTogglePassword') targetInput!: HTMLInputElement;
  @Input() showIconClass: string = 'pi-eye';
  @Input() hideIconClass: string = 'pi-eye-slash';

  private shown = false;

  constructor(private el: ElementRef) {}

  @HostListener('click')
  onClick() {
    this.shown = !this.shown;
    if (this.shown) {
      this.targetInput.type = 'text';
      this.el.nativeElement.classList.remove(this.hideIconClass);
      this.el.nativeElement.classList.add(this.showIconClass);
    } else {
      this.targetInput.type = 'password';
      this.el.nativeElement.classList.remove(this.showIconClass);
      this.el.nativeElement.classList.add(this.hideIconClass);
    }
  }

}
