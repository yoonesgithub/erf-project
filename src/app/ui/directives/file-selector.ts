import { Directive, ElementRef, HostListener, inject, input, output } from '@angular/core';
import { Notif } from '../../logic/services/global/notif';
import { FileSelectionDirectiveOutput, validFileCategories } from '../../logic/models/global/file.models';
import { imageIsVaid, pdfIsVaid, videoIsVaid } from '../../logic/utility/global/file.utl';
import { validImageExtensions, validPdfExtensions, validVideoExtensions } from '../../logic/constants/global/files.constants';

@Directive({
  selector: '[appFileSelector]'
})
export class FileSelector {
  // Services
  private notif = inject(Notif);
  private host = inject(ElementRef<HTMLInputElement>);

  // Inputs
  maxSizeMB = input<number>(5);
  fileCategory = input.required<validFileCategories>();
  targetDOMElement = input<HTMLImageElement | HTMLVideoElement | HTMLAudioElement | null>(null);

  /** اگر true باشد، چند فایل (از input یا drop) را پردازش می‌کند، در غیر این صورت فقط اولین فایل */
  multi = input<boolean>(false);

  // Outputs (بدون تغییر)
  setFile = output<FileSelectionDirectiveOutput>();

  // change روی <input type="file">
  @HostListener('change', ['$event'])
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }

    this.handleFiles(input.files);

    // ریست کردن تا بتوان همان فایل را مجدداً انتخاب کرد
    input.value = '';
  }

  // Handle dragover event for visual feedback (optional)
  @HostListener('dragover', ['$event'])
  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
  }

  // Handle dragleave event for visual feedback (optional)
  @HostListener('dragleave', ['$event'])
  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
  }

  // Handle file drop event
  @HostListener('drop', ['$event'])
  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();

    const dt = event.dataTransfer;
    if (dt?.files && dt.files.length > 0) {
      this.handleFiles(dt.files);
    }
  }

  /** مرکزی برای هندل کردن FileList، با توجه به multi */
  private handleFiles(fileList: FileList) {
    const files = Array.from(fileList);

    if (this.multi()) {
      // برای پشتیبانی از چند فایل
      for (const file of files) {
        this.processFile(file);
      }
    } else {
      // فقط اولین فایل
      this.processFile(files[0]);
    }
  }

  private processFile(file: File) {
    // 1. Size Validation
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > this.maxSizeMB()) {
      this.notif.error(
        'فایل بیش از حد بزرگ است',
        `حداکثر حجم مجاز ${this.maxSizeMB()} مگابایت است.`
      );
      return;
    }

    // 2. Type Validation
    let typeValidator: ((file: File, typeProp: string) => boolean) | null = null;
    let validExtensionsMessage = '';

    switch (this.fileCategory()) {
      case 'img':
        typeValidator = imageIsVaid;
        validExtensionsMessage = JSON.stringify(validImageExtensions());
        break;
      case 'pdf':
        typeValidator = pdfIsVaid;
        validExtensionsMessage = JSON.stringify(validPdfExtensions());
        break;
      case 'video':
        typeValidator = videoIsVaid;
        validExtensionsMessage = JSON.stringify(validVideoExtensions());
        break;
      case 'audio':
      case 'any':
      default:
        typeValidator = null; // No specific type validation for these categories
        break;
    }

    if (typeValidator && !typeValidator(file, 'type')) {
      this.notif.error(
        'فایل نامعتبر',
        `لطفا یک فایل با فرمت‌های معتبر انتخاب کنید: ${validExtensionsMessage}`
      );
      return;
    }

    // 3. File is valid, generate URL and emit
    const url = URL.createObjectURL(file);
    if (this.targetDOMElement()) {
      this.targetDOMElement()!.src = url;
    }

    // خروجی همان قبلی است: تک‌فایلی
    this.setFile.emit({ file, url });
  }
}
