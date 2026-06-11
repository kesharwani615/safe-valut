import { IUploadDocumentResponseMerged } from "./common";

export interface ICategoriesResponse {
    success: boolean;
    message: string;
    data: ICategoriesData;
}

export interface ICategoriesData {
    categories: ICategory[];
}

export interface ICategory {
    id: string;
    name: string;
    status: string;
    professionalCount: number;
}

export interface IProfessionalsResponse {
    success: boolean;
    data: IProfessionalsData;
}

export interface IProfessionalsData {
    professionals: IProfessional[];
    pagination: IPagination;
}

export interface IProfessional {
  id: string;
  userId: string;
  fullName: string;
  jobProfile: string;
  category: string;
  subCategory: string;
  experience: string;
  about: string;
  profileImage: {
    downloadUrl: string;
    storageKey: string;
  }
}

export interface IPagination {
    page: number;
    limit: number;
    total: number;
    pages: number;
}

export interface IProfessionalDetailResponse {
  success: boolean;
  data: IProfessionalDetailData;
}

export interface IProfessionalDetailData {
  professional: IProfessional;
}

export interface RaiseQueryForm {
    requestType: string; // e.g. "generalized"
    categoryId: string;
    subCategory: string;
    title: string;
    description: string;
    targetPspUserId: string;
    hirerRole: string;
    documents: IUploadDocumentResponseMerged[];
}