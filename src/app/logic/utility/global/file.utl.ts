import { imageTypes, pdfTypes, videoTypes } from "../../constants/global/files.constants";
import { compeleteApiMediaUrl } from "./api.utl";
export const validateType = (file: any, typeProp: string, types: string[]) => types.includes(file[typeProp]);
export const imageIsVaid = (file: any, typeProp: string) => validateType(file, typeProp, imageTypes);
export const pdfIsVaid = (file: any, typeProp: string) => validateType(file, typeProp, pdfTypes);
export const videoIsVaid = (file: any, typeProp: string) => validateType(file, typeProp, videoTypes);
export function  getReadableFileSize(size?: number): string {
  const oneMB = 1024 * 1024;
  if(!size) return '0 Mb';
  if (size < oneMB) {
    // زیر ۱ مگابایت → بر حسب کیلوبایت
    return (size / 1024).toFixed() + ' KB';
  } else {
    // یک مگابایت یا بیشتر → بر حسب مگابایت
    return (size / oneMB).toFixed(1) + ' MB';
  }
}
export function resolveFileValue(
  hasOldFile: boolean,
  newFile?: File | null
): File | null {

  if (newFile) {
    return newFile;
  }

  if (hasOldFile) {
    return null;
  }

  return null;
}

function triggerDownload(href: string, filename: string) {
  const a = Object.assign(document.createElement('a'), { href, download: filename });
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function downloadBlob(url: string, filename: string) {
  triggerDownload(url, filename);URL.revokeObjectURL(url);
}

export function downloadUrl(url: string, filename: string) {
  triggerDownload(compeleteApiMediaUrl(url), filename);
}

