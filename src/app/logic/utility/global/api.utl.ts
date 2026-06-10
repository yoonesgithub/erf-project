import { API_BASE_URL } from "../../constants/global/global.consts";

export const compeleteApiMediaUrl = (incompleteUrl: string) => `${API_BASE_URL}${incompleteUrl}`;
