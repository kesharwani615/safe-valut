import { CompanyInfo, IProfileHighlight } from "./auth";


export interface DealFilter {
  page: string | number;
  limit: string | number;
  status?: string;
}

export interface DealPayload {
  dealType: string;
  noOfSharesOffer: number | string;
  faceValue: number | string;
  bookValue: number | string;
  premium: number | string;
  minimumLot: number | string;
  maximumLot: number | string;
  priceBandMin: number | string;
  priceBandMax: number | string;
  expiryDate: string; // ISO date
  specialConditions: string[];
  remarks: string;
  // companyBankAccount: CompanyBankAccount;
  //   approvedFee?: number;
  financialReport: FinancialReport;
  calculationMethod: CalculationMethod;
}

export interface CompanyBankAccount {
  accountName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  bankBranch: string;
}

export interface FinancialReport {
  npmPercent: FinancialMetric[];
  tnw: FinancialMetric[];
  totalIncome: FinancialMetric[];
}

export interface FinancialMetric {
  year: number;
  value: number;
}

export interface CalculationMethod {
  npmPercent: string;
  tnw: string;
  totalIncome: string;
}


export interface IDealsResponse {
  success: boolean;
  deals: IDeal[];
  total: number;
  page: number;
  limit: number;
  pages: number;
  highlightedVideo: IProfileHighlight;
}

export interface IDealDetailsResponse {
  success: boolean;
  data: IDeal;
}

export interface IDeal {
  _id: string;
  createdBy: string;
  role: string;
  dealType: string;
  noOfSharesOffer: number;
  faceValue: number;
  bookValue: number;
  premium: number;
  dealSize: number;
  minimumLot: number;
  maximumLot: number;
  priceBandMin: number;
  priceBandMax: number;
  expiryDate: string;
  status: string;
  specialConditions: string[];
  remarks: string;

  companyInfo: CompanyInfo;
  companyBankAccount: CompanyBankAccount;

  approvedFee: number | null;

  financialReport: IFinancialReport;
  calculationMethod: Record<string, string>;

  noOfViews: number;
  noOfOffers: number;
  noOfLikes: number;
  subscribed: number;
  available: number;
  underProcess: number;
  noOfAcceptedOffers: number;

  isPromoted: boolean;
  isActive: boolean;
  isDeleted: boolean;

  payment: IPayment;

  createdAt: string;
  updatedAt: string;

  dealId: string;
  review: IReview;
  profileHighlights: IProfileHighlight[]

  __v: number;
  id: string;
}

// export interface ICompanyInfo {
//   companyName: string;
//   registrationNumber: string;
//   address: string;
//   taxIdentification: string;
//   businessDomain: string;
//   businessActivityDescription: string;
//   dateOfIncorporation: string;
//   companyStatus: string;

//   legalDocuments: IApplicationDocument[];
//   directors: IDirector[];
//   managementTeam: IManagementTeam[];
// }

export interface IDirector {
  name: string;
  linkedinProfileLink: string;
}

export interface IManagementTeam {
  name: string;
  role: string;
  profileDetails: string;
}

export interface IFinancialReport {
  averages: Record<string, number>;

  // dynamic keys like npmPercent, tnw, etc.
  [key: string]: IYearData[] | Record<string, number>;
}

export interface IYearData {
  year: number;
  value: number | null;
}

export interface IPayment {
  status: string;
  currency: string;
  amount: number;
  paidAt: string;
  total: number;
  transactionId: string;
}

export interface IReview {
  submittedAt?: string;
  rejectReason?: null;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface IRequestDocument {
  docType: string;
  fileName: string;
  mimeType: string;
  size: number;
  storageKey: string;
  downloadUrl: string;
}

export interface IRequest {
  _id: string;
  id: string;
  requestNumber: string;
  hirerUserId: string;
  hirerRole: string;
  requestType: string;
  targetPspUserId: string | null;
  categoryId: string;
  categoryName: string;
  subCategory: string;
  title: string;
  description: string;
  documents: IRequestDocument[];
  status: string;
  dealId: string | null;
  engagementId: string | null;
  hiredPspUserId: string | null;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  interestCount: number;
}

export interface IPagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface IRequestData {
  requests: IRequest[];
  pagination: IPagination;
}

export interface IRequestResponse {
  success: boolean;
  data: IRequestData;
}


export interface IRequestDocument {
  docType: string;
  fileName: string;
  mimeType: string;
  size: number;
  storageKey: string;
}

export interface IRequestData {
  _id: string;
  requestNumber: string;
  hirerUserId: string;
  hirerRole: string;
  requestType: string;
  targetPspUserId: string | null;
  categoryId: string;
  categoryName: string;
  subCategory: string;
  title: string;
  description: string;
  documents: IRequestDocument[];
  status: string;
  dealId: string | null;
  engagementId: string | null;
  hiredPspUserId: string | null;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  interestCount: number;
}

export interface IRequestDataResponse {
  success: boolean;
  data: IRequestData;
}