export type ApiResponseTemplate<TData> = ApiResponseBase & typeApiResponseData<TData>;

export type typeApiResponseData<TData> = {
  data: TData
}

export type ApiResponseBase = {
  isSuccess: boolean;
  message: string;
};

