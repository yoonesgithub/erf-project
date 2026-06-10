export function resolveLink(value: string): string {
  if (!value) return '';

  const v = value.trim();

  // اگر http/https داشت
  if (/^https?:\/\//i.test(v)) {
    return v;
  }

  // اگر شبیه دامنه بود (example.com)
  if (/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(v)) {
    return `https://${v}`;
  }

  // در غیر اینصورت سرچ گوگل
  return `https://www.google.com/search?q=${encodeURIComponent(v)}`;
}

export function objectToFormData(
  obj: any,
  formData: FormData = new FormData(),
  parentKey?: string
): FormData {

  if (obj === null || obj === undefined) return formData;

  // ✅ File
  if (obj instanceof File) {
    if (!parentKey) throw new Error('Missing form key for File');
    formData.append(parentKey, obj);
    return formData;
  }

  // ✅ Primitive
  if (typeof obj !== 'object') {
    if (parentKey) formData.append(parentKey, obj.toString());
    return formData;
  }

  // ✅ Array (با index)
  if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      const arrayKey = `${parentKey}[${index}]`;
      objectToFormData(item, formData, arrayKey);
    });
    return formData;
  }

  // ✅ Object
  Object.keys(obj).forEach(key => {
    const value = obj[key];
    const formKey = parentKey ? `${parentKey}.${key}` : key;
    objectToFormData(value, formData, formKey);
  });

  return formData;
}
