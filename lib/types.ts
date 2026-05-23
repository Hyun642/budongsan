export type SortKey =
  | "fit"
  | "insurance"
  | "cost"
  | "moveIn"
  | "rating"
  | "fee";

export type PropertyProposal = {
  id: string;
  agency: string;
  title: string;
  dealType: string;
  deposit: string;
  depositValue: number;
  monthlyRent: string;
  maintenanceFee: string;
  maintenanceFeeValue: number;
  location: string;
  transit: string;
  moveInDate: string;
  moveInRank: number;
  propertyType: string;
  area: string;
  floor: string;
  pet: string;
  loan: string;
  insurance: string;
  insuranceScore: number;
  safetyChecks: string[];
  fitScore: number;
  rating: number;
  reviewCount: number;
  brokerageFee: string;
  brokerageFeeRate: number;
  comment: string;
  badges: string[];
};

export type InfoSection = {
  title: string;
  body?: string;
  items?: string[];
};
