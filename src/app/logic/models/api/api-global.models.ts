export type ApiResponseTemplate<TData> = {
  isSuccess: boolean,
  message: string,
  data: TData
}
