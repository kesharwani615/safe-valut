export const EMAIL_REGEX =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

export const defaultCode = 'in';

export const MOBILE_REGEX = /^[0-9]{10}$/;

export const ENTITYTYPES = [
  "Private Limited Company (Pvt. Ltd.)",
  "Public Limited Company (Ltd.)",
  "Limited Liability Partnership (LLP)",
  "One Person Company (OPC)",
  "Partnership Firm",
  "Sole Proprietorship",
  "Section 8 Company (Non-Profit)",
  "Limited Liability Company (LLC)",
  "Corporation (Inc.)"
];

export const TYPEOFCOMPANY = [
  "Start-up",
  "Micro Enterprise",
  "Small Enterprise",
  "Medium Enterprise",
  "Large Enterprise",
  "Private Company",
  "Public Company",
  "Government Company",
  "Subsidiary Company",
  "Joint Venture"
];

export const INDUSTRYTYPES = [
  "Information Technology (IT)",
  "Healthcare & Pharmaceuticals",
  "Banking & Financial Services",
  "Education & EdTech",
  "Manufacturing",
  "Retail & E-commerce",
  "Real Estate & Construction",
  "Telecommunications",
  "Media & Entertainment",
  "Logistics & Supply Chain",
  "Energy & Utilities",
  "Agriculture & Food Processing",
  "Hospitality & Tourism",
  "Automobile & Transportation",
  "Other"
];

export const BUSINESSDOMAINS = [
  "E-commerce",
  "Healthcare",
  "Education",
  "Finance",
  "Real Estate",
  "Travel & Tourism",
  "Food & Beverage",
  "Retail",
  "Manufacturing",
  "Information Technology",
  "Telecommunications",
  "Logistics & Supply Chain",
  "Media & Entertainment",
  "Automobile",
  "Pharmaceutical",
  "Construction",
  "Agriculture",
  "Fashion & Apparel",
  "Fitness & Wellness",
  "Consulting",
  "Marketing & Advertising",
  "Hospitality",
  "Energy & Utilities",
  "Insurance",
  "Legal Services",
  "NGO / Non-Profit",
  "Gaming",
  "Sports",
  "Event Management",
  "Others"
];

export const DEALTYPES = ["equity", "debt", "ipo", "bond", "convertible"];

export const financialFieldMap = [
  { key: 'totalOperatingIncome', label: 'Total Operating Income', color: '#D8E4F0' },
  { key: 'otherIncome', label: 'Other Income', color: '#E1F8EF' },
  { key: 'totalIncome', label: 'Total Income', color: '#EAF6F2' },
  { key: 'interest', label: 'Interest', color: '#EAFFF8' },
  { key: 'depreciation', label: 'Depreciation', color: '#FDECD4' },
  { key: 'ebitda', label: 'EBITDA', color: '#F4F7D5' },
  { key: 'pbt', label: 'PBT', color: '#E5F3E5' },
  { key: 'tax', label: 'Tax', color: '#DDEFF9' },
  { key: 'netProfit', label: 'Net Profit', color: '#F2F9F2' },
  { key: 'eps', label: 'EPS', color: '#FDF4D5' },
  { key: 'opmPercent', label: 'OPM %', color: '#EAF4FA' },
  { key: 'npmPercent', label: 'NPM %', color: '#F1F8EA' },
  { key: 'tnw', label: 'TNW', color: '#FDE7E7' },
  { key: 'totalFixedAssetNetBlock', label: 'Total Fixed Asset (Net Block)', color: '#F8E6E1' },
  { key: 'tolTnw', label: 'TOL/TNW', color: '#F6F3EA' },
  { key: 'totalWorkingCapitalDebt', label: 'Total Working Capital Debt', color: '#F9EAFF' },
  { key: 'totalTermLoan', label: 'Total Term Loan', color: '#D8E4F0' },
  { key: 'totalDebt', label: 'Total Debt', color: '#E1F8EF' },
  { key: 'debtEquity', label: 'Debt/Equity', color: '#EAF6F2' },
  { key: 'termDebtEbitda', label: 'Term Debt/EBITDA', color: '#EAFFF8' },
  { key: 'totalDebtEbitda', label: 'Total Debt/EBITDA', color: '#FDECD4' },
  { key: 'currentRatio', label: 'Current Ratio', color: '#F4F7D5' },
  { key: 'interestCoverRatio', label: 'Interest Cover Ratio', color: '#E5F3E5' },
  { key: 'dscr', label: 'DSCR', color: '#DDEFF9' },
];



