export type Lang = "en" | "bn";
export type Role = "buyer" | "supplier" | "admin";

export interface User {
  role: Role;
  name: string;
  email: string;
  companyName: string;
  location?: string;
}

export type ListingStatus = "Active" | "Paused";

export interface Listing {
  id: string;
  supplierId: string;
  supplierName: string;
  supplierLocation: string;
  supplierVerified: boolean;
  category: string;
  material: string;
  dailyOutputKg: number;
  moqKg: number;
  pricePerKg: number;
  deliveryDays: number;
  status: ListingStatus;
}

export interface BuyerRequirement {
  category: string;
  material: string;
  quantity: string;
  notes: string;
  targetPricePerKg: number;
  maxBudget: number;
  deadlineDays: number;
  deliveryLocation: string;
  notifyVia: "whatsapp" | "sms" | "both";
}

export interface Match {
  listing: Listing;
  score: number;
}

export type VerificationStatus = "Pending" | "Under Review" | "Approved" | "Rejected";

export interface VerificationRequest {
  id: string;
  companyName: string;
  submittedOn: string;
  documents: string;
  status: VerificationStatus;
}
