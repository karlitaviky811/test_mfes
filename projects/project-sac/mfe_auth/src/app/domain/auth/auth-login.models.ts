export interface AuthLoginRequest {
  username: string;
  password: string;
  entryType: 'USER';
  revokingSessions: boolean;
  authenticationType: 'AD';
  loginFunction: '2001';
  domain: 'credix';
  secretKey: string;
}

export interface AuthLoginResponse {
  token?: string;
  refreshToken?: string;
  expiresIn?: number;
  userId?: string | number;
  data?: {
    token?: string;
    refreshToken?: string;
    expiresIn?: number;
    userId?: string | number;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}
