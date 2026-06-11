export interface ILoginPayload {
  email: string
  password: string
  role: string
}

export interface ISignInPayload {
  email: string
  confirmPassword: string
  password: string
  phone: string
  role: string
  accept: boolean
}

export interface IResetPasswordPayload {
  confirmPassword: string
  password: string
}

export interface IForgotPasswordPayload {
  email: string
}

export interface IDocuments {
  docType: string
  fileName: string
  mimeType: string
  size: number
}

export interface ISignUpStepPayload {
  // step 1 
  organisationLegalName: string
  registrationNumber: string
  officialEmail: string
  entityType: string
  typeOfCompany: string
  industryType: string
  geography: string
  address: string
  city: string
  state: string
  country: string
  zipCode: string
  dateOfIncorporation: string
  numberOfEmployees: number | string
  turnover: number | string
  netProfit: number | string
  netWorth: number | string
  sizeOfInvestment: number | string
  pan: string
  gstNumber: string
  registeredAddress: string
  communicationAddress: string
  primaryBusinessDomain: string
  businessActivitiesDescription: string
  companydocuments: IDocuments[]
  // step 2 
  representativeLegalName: string
  representativePhone: string
  representativeEmail: string
  representativeJobRole: string
  representativePAN: string
  representativeAadhar: string

  panDocument: IDocuments
  aadhar: IDocuments
  companyAuthorityLetter: IDocuments
  authorizationDocuments: IDocuments[]
}


export interface ICompanyDetailsResponse {
  success: boolean;
  data: IApplicationDetailsData;
}

export interface IApplicationDetailsData {
  application: IApplicationInfo;
  details: ICompanyDetails;
  status: IApplicationStatus;
  documents: IApplicationDocument[];
}

export interface IApplicationInfo {
  id: string;
  role: string;
}

export interface ICompanyDetails {
  id: string;
  applicationId: string;

  organisationLegalName: string;
  registrationNumber: string;
  officialEmail: string;

  entityType: string;
  typeOfCompany: string;
  industryType: string;
  geography: string;
  dateOfIncorporation: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  numberOfEmployees: number;
  turnover: number;
  netProfit: number;
  netWorth: number;
  sizeOfInvestment: number;

  pan: string;
  gstNumber: string;

  registeredAddress: string;
  communicationAddress: string;

  primaryBusinessDomain: string;
  businessActivitiesDescription: string;

  representativeAadhar: string;
  representativeEmail: string;
  representativeJobRole: string;
  representativeLegalName: string;
  representativePAN: string;
  representativePhone: string;

  createdAt: string; // or Date if you parse it
  updatedAt: string; // or Date if you parse it
}


export interface IApplicationStatus {
  status: string;
  currentStep: number;
}


export interface IApplicationDocument {
  id: string;
  docType: string;
  fileName: string;
  mimeType: string;
  size: number;
  status: string;
  storageKey: string;
  downloadUrl: string;
}


export interface CompanyDetailsResponse {
  success: boolean;
  data: CompanyDetails;
}

export interface CompanyDetails {
  _id: string;
  userId: string;
  role: string;
  companyInfo: CompanyInfo;
  financialReport: IFinancialReport;
  companyBankAccount: ICompanyBankAccount;
  calculationMethod: ICalculationMethod;
  profileHighlights: IProfileHighlight[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface IProfileHighlight {
  id: string;
  youtubeUrl: string;
  videoName: string;
  isHighlighted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ICalculationMethod {
  currentRatio: string
  debtEquity: string
  dscr: string
  eps: string
  interestCoverRatio: string
  npmPercent: string
  opmPercent: string
  tolTnw: string
}

export interface ICompanyBankAccount {
  accountName: string
  accountNumber: string
  bankBranch: string
  bankName: string
  ifscCode: string
}
export interface CompanyInfo {
  companyName: string;
  registrationNumber: string;
  taxIdentification: string;
  businessDomain: string;
  entityType: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  businessActivityDescription: string;
  dateOfIncorporation: string;
  companyStatus: string;
  legalDocuments: IApplicationDocument[];
  directors: any[]; // update later if structure available
  managementTeam: any[]; // update later if structure available
}


export interface IFinancialReport {
  totalOperatingIncome: IYearlyData;
  otherIncome: IYearlyData;
  totalIncome: IYearlyData;
  interest: IYearlyData;
  depreciation: IYearlyData;
  ebitda: IYearlyData;
  tax: IYearlyData;
  netProfit: IYearlyData;
  eps: IYearlyData;
  opmPercent: IYearlyData;
  npmPercent: IYearlyData;
  tnw: IYearlyData;
  totalFixedAssetNetBlock: IYearlyData;
  tolTnw: IYearlyData;
  totalWorkingCapitalDebt: IYearlyData;
  totalTermLoan: IYearlyData;
  totalDebt: IYearlyData;
  debtEquity: IYearlyData;
  termDebtEbitda: IYearlyData;
  currentRatio: IYearlyData;
  interestCoverRatio: IYearlyData;
  dscr: IYearlyData;
}


export interface IYearlyData {
  [year: string]: string; // "2019" | "2020" | ...
}

export interface UpdateAccountPayload {
  companyInfo: ICompanyInfo
  companyBankAccount: ICompanyBankAccount
}

export interface ICompanyInfo {
  companyName: string
  registrationNumber: string
  address: string
  city: string
  state: string
  country: string
  entityType: string
  zipCode: string
  taxIdentification: string
  businessDomain: string
  businessActivityDescription: string
  dateOfIncorporation: string
  companyStatus: string
  managementTeam: IManagementTeam[]
  legalDocuments: Partial<IApplicationDocument>[]
}

export interface IManagementTeam {
  name: string
  role: string
  profileDetails: string
}

export interface IDirector {
  name: string
  linkedinProfileLink: string
}
