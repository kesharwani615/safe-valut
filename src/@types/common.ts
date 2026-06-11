
export interface IUploadDocumentResponse {
  uploadUrl: string;
  storageKey: string;
  expiresIn: number;
  docType: string;
  fileName: string;
  mimeType: string;
  size: number;
}

export interface IUploadDocumentResponseMerged {
  uploadUrl: string;
  storageKey: string;
  expiresIn: number;
  docType: string;
  fileName: string;
  file: File
  mimeType: string;
  size: number;
}

export interface IOptions {
  label: string;
  value: string;
}

export interface Country {
  continent: string;
  capital: string;
  languages: string;
  geonameId: number;
  south: number;
  isoAlpha3: string;
  north: number;
  fipsCode: string;
  population: string;
  east: number;
  isoNumeric: string;
  areaInSqKm: string;
  countryCode: string;
  west: number;
  countryName: string;
  postalCodeFormat: string;
  continentName: string;
  currencyCode: string;
}
