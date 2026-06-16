export interface CoreAuthLoginRequest {
  username: string;
  password: string;
  entryType: 'USER';
  revokingSessions: boolean;
  authenticationType: 'AD';
  loginFunction: '2001';
  domain: 'credix';
}

export interface CoreAuthLoginResponse {
  token?: string;
  refreshToken?: string;
  expiresIn?: number;
  [key: string]: unknown;
}


export interface LogoutRequest {
  userId: string | number;
  resultCode: string;
  secretKey: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  type: string;
  status: number;
}
