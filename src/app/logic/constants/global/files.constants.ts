export const imageTypes = ['image/jpeg','image/png','image/avif',
'image/webp','image/svg+xml','image/tiff','image/gif','image/bmp'];

export const videoTypes = ['video/mp4','video/mpeg','video/ogg'];
export const pdfTypes = ['application/pdf'];
export const validImageExtensions = () => imageTypes.map(t => t.replace('image/', '.'));
export const validPdfExtensions = () => pdfTypes.map(t => t.replace('application/', '.'));
export const validVideoExtensions = () => pdfTypes.map(t => t.replace('video/', '.'));