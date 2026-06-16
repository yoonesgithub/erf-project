
export const WEBSITES_BASE_API_URL: string = 'Website';
export const WEBSITES_LIST_API_URL: string = `${WEBSITES_BASE_API_URL}/list`;
export const WEBSITES_UPDATE_API_URL: (id: string | number) => string = (id: string | number) => `${WEBSITES_BASE_API_URL}/${id}`;
export const WEBSITES_CREATE_API_URL: string = WEBSITES_BASE_API_URL;
export const WEBSITES_DETAIL_API_URL: (id: string | number) => string = (id: string | number) => `${WEBSITES_BASE_API_URL}/${id}`;
