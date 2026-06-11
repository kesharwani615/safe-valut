export interface IPanelUserPayload{
    email:string
    phone:string
    firstName:string
    lastName:string
    jobRole:string
    pan:string
    aadharNumber:string
}

// User Roles Type (strict version)

// Single User Interface
export interface ISubUser {
  _id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;

  roles: string[];

  entityType: string | null;

  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isActive: boolean;
  isSubUser: boolean;

  parentUserId: string;
  createdBy: string;

  jobRole: string;

  pan: string;
  aadharNumber: string;

  createdAt: string;
  updatedAt: string;

  __v: number;
}

// Pagination Interface
export interface IPagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

// API Response Interface
export interface ISubUserListResponse {
  success: boolean;
  data: ISubUser[];
  pagination: IPagination;
}