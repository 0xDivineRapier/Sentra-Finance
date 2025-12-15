export enum KYCStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

export interface Borrower {
  id: string;
  name: string;
  verified_monthly_income: number;
  kyc_status: KYCStatus;
}

export enum LoanProductType {
  PRODUCTIVE_SHORT = 'PRODUCTIVE_SHORT',
  PRODUCTIVE_LONG = 'PRODUCTIVE_LONG',
  CONSUMPTIVE = 'CONSUMPTIVE'
}

export interface LoanProduct {
  id: string;
  code: string;
  max_tenor_days: number;
  daily_interest_rate_cap: number;
  type: LoanProductType;
}

export enum LoanStatus {
  ACTIVE = 'ACTIVE',
  PAID = 'PAID',
  DEFAULTED = 'DEFAULTED'
}

export interface Loan {
  id: string;
  borrower_id: string;
  product_id: string;
  principal_amount: number;
  disbursement_date: string;
  due_date: string;
  status: LoanStatus;
}

export interface LedgerEntry {
  id: string;
  transaction_id: string;
  account_code: string;
  debit: number;
  credit: number;
  created_at: string;
}

export interface ComplianceError {
  field: string;
  message: string;
}