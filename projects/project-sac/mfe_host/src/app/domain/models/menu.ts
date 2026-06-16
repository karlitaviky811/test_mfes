
export interface MenuByAppRequest {
  appId: number;
  parentId: number | null;
  userId: number;
}

export interface MenuItem {
  id: number;
  appId: number;
  parentId: number | null;
  codeMenu: string;
  isFinal: number;
  isLink: number;
  label: string;
  description: string | null;
  order: number;
  section: number;
  url: string;
  urlLink: string | null;
  iconCodeMenu: string;
  optionName: string | null;
  type: number;
  statusId: number;
}

export interface MenuByAppResponse {
  menuList: MenuItem[];
}
