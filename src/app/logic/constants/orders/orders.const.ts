export const SINGLE_ORDER_BASE_API_URL: string = 'Package';
export const ORDER_BUY_API_URL: string = `${SINGLE_ORDER_BASE_API_URL}/buy-custom-online`;


export const SEFARESH_BASE_API_URL: string = 'Order';
export const SEFARESH_MAGHALE_BASE_API_URL = 'my-maghales';
export const SEFARESH_MAGHALE_LIST_API_URL: string = `${SEFARESH_BASE_API_URL}/${SEFARESH_MAGHALE_BASE_API_URL}`;
export const SEFARESH_MAGHALE_DETAIL_API_URL = (id: string | number) => `${SEFARESH_BASE_API_URL}/${SEFARESH_MAGHALE_BASE_API_URL}/${id}`;
