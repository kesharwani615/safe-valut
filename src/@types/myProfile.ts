import { IApplicationDocument } from "./auth"
import { IUploadDocumentResponse } from "./common"

export interface IProfilePayload {
    title: string
    shortTitle: string
    description: string
    coverImage: IUploadDocumentResponse | null
    profileImage: IUploadDocumentResponse | null
}


// Company Profile Data
export interface ICompanyProfile {
  _id: string;
  userId: string;
  role: string;
  __v: number;

  coverImage: IApplicationDocument;
  profileImage: IApplicationDocument;

  companyName: string;
  title: string;
  shortTitle: string;
  description: string;

  createdAt: string;
  updatedAt: string;
}

// API Response
export interface ICompanyProfileResponse {
  success: boolean;
  data: ICompanyProfile;
}

export interface IGetCompanyAchievementsResponse {
  success: boolean;
  data: ICompanyAchievement[];
}

export interface ICompanyAchievement {
  _id: string;
  userId: string;
  role: string;
  description: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  image: IApplicationDocument;
}

export interface CompanyAchievementData {
  image: IApplicationDocument;
  _id: string;
  userId: string;
  role: string;
  description: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface CompanyAchievementResponse {
  success: boolean;
  data: CompanyAchievementData;
}