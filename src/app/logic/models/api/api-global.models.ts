export type ApiResponseTemplate<TData> = ApiResponseBase & typeApiResponseData<TData>;

export type typeApiResponseData<TData> = {
  data: TData
}

export type ApiResponseBase = {
  isSuccess: boolean;
  message: string;
};

export type PagedData<TItem> = {
  totalCount: number;
  data: TItem[];
  [key: string]: any;
};

export type PagedResponse<TItem> = {
  data: PagedData<TItem>;
  [key: string]: any; 
};
export type GlobalSortDir = 'desc' | 'asc';

export type Primitive = string | number | boolean | null | undefined;

export type AdditionalFilters = Record<string, Primitive>;

export type RangedFilter = {
  field: string,
  from: string,
  to?: string
}

export type Pagination = { pageNumber: number; pageSize: number };

export type Search<TKey extends string> = {
  searchTerm?: string;
  searchFields?: TKey[];
};

export type getMethodQuery<TSortValue, TSortDir, TSearchKey extends string> =
  Pagination &
  Search<TSearchKey> & {
    orderBy?: TSortValue,
    sortDirection?: TSortDir,
    additionalFilters?: AdditionalFilters;
    rangeFilters?: RangedFilter[]
  };

