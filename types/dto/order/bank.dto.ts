export interface BankDTO {
  type: string;
  bank_logo: string;
  bank_name: string;
  bank_branch: string;
  acc_name: string;
  acc_number: string;
}


export interface BankInfoDTO {
  bank: BankDTO[]
}