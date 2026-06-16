export type CoreUserApiItem = {
  id?: number | string;
  active?: boolean;
  status?: boolean | string | number;
  enabled?: boolean;
  identity?: string | number;
  identification?: string | number;
  documentNumber?: string | number;
  fullName?: string;
  name?: string;
  user?: string;
  username?: string;
  createdByUser?: string | number;
  createdAt?: string;
  updatedAt?: string;
};

export type UsersPagination = {
  totalElements: number;
  hasNext: boolean;
  page: number;
  recordsOnPage: number;
  size: number;
  totalPages: number;
  hasPrevious: boolean;
  isPaginated: boolean;
};

export type UsersApiEnvelope = {
  data?: {
    content?: CoreUserApiItem[];
    pagination?: UsersPagination;
  };
  message?: string;
  errors?: unknown;
  auxErrorCode?: string | null;
};

export type UsersApiResponse =
  | CoreUserApiItem[]
  | {
      data?: CoreUserApiItem[];
      users?: CoreUserApiItem[];
      items?: CoreUserApiItem[];
      results?: CoreUserApiItem[];
    }
  | UsersApiEnvelope;

