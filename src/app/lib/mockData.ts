import type { BuyerRequirement, Listing, Match, VerificationRequest } from "./types";

export const MATERIAL_CATEGORIES = [
  "Poly Packaging",
  "Polyester Staple Fiber",
  "BOPP / PP Packaging",
  "Cotton Yarn / Thread",
];

export const MATERIAL_TYPES: Record<string, string[]> = {
  "Poly Packaging": ["HDPE Woven Sacks", "LDPE Poly Bags", "BOPP Rolls"],
  "Polyester Staple Fiber": ["32mm Polyester Staple Fiber", "Recycled PSF"],
  "BOPP / PP Packaging": ["BOPP Laminated Bags", "PP Woven Sacks"],
  "Cotton Yarn / Thread": ["Combed Cotton Yarn", "Carded Cotton Yarn"],
};

export const DELIVERY_LOCATIONS = ["Gazipur, Dhaka", "Savar, Dhaka", "Narayanganj", "Chittagong"];

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: "l1",
    supplierId: "s1",
    supplierName: "Dhaka Poly Industries Ltd.",
    supplierLocation: "Savar, Dhaka",
    supplierVerified: true,
    category: "Poly Packaging",
    material: "HDPE Woven Sacks",
    dailyOutputKg: 12000,
    moqKg: 500,
    pricePerKg: 198,
    deliveryDays: 3,
    status: "Active",
  },
  {
    id: "l2",
    supplierId: "s2",
    supplierName: "Bengal Pack Solutions",
    supplierLocation: "Gazipur",
    supplierVerified: true,
    category: "Poly Packaging",
    material: "HDPE Woven Sacks",
    dailyOutputKg: 8500,
    moqKg: 1000,
    pricePerKg: 205,
    deliveryDays: 5,
    status: "Active",
  },
  {
    id: "l3",
    supplierId: "s3",
    supplierName: "Narayanganj Mill & Pack",
    supplierLocation: "Narayanganj",
    supplierVerified: false,
    category: "Poly Packaging",
    material: "HDPE Woven Sacks",
    dailyOutputKg: 6200,
    moqKg: 500,
    pricePerKg: 212,
    deliveryDays: 4,
    status: "Active",
  },
  {
    id: "l4",
    supplierId: "s4",
    supplierName: "Metro Packaging Corp",
    supplierLocation: "Tongi, Gazipur",
    supplierVerified: true,
    category: "Poly Packaging",
    material: "HDPE Woven Sacks",
    dailyOutputKg: 20000,
    moqKg: 2000,
    pricePerKg: 195,
    deliveryDays: 7,
    status: "Active",
  },
  {
    id: "l5",
    supplierId: "s1",
    supplierName: "Dhaka Poly Industries Ltd.",
    supplierLocation: "Savar, Dhaka",
    supplierVerified: true,
    category: "Poly Packaging",
    material: "LDPE Poly Bags",
    dailyOutputKg: 8000,
    moqKg: 500,
    pricePerKg: 185,
    deliveryDays: 3,
    status: "Active",
  },
  {
    id: "l6",
    supplierId: "s1",
    supplierName: "Dhaka Poly Industries Ltd.",
    supplierLocation: "Savar, Dhaka",
    supplierVerified: true,
    category: "Polyester Staple Fiber",
    material: "32mm Polyester Staple Fiber",
    dailyOutputKg: 3000,
    moqKg: 2000,
    pricePerKg: 320,
    deliveryDays: 7,
    status: "Paused",
  },
];

export const INITIAL_VERIFICATION_QUEUE: VerificationRequest[] = [
  { id: "v1", companyName: "Savar Polymer Mills Ltd.", submittedOn: "12 Jul 2025", documents: "Trade License + TIN", status: "Pending" },
  { id: "v2", companyName: "Green Pack Industries", submittedOn: "11 Jul 2025", documents: "Trade License + TIN + VAT", status: "Under Review" },
  { id: "v3", companyName: "Narsingdi Yarn Factory", submittedOn: "10 Jul 2025", documents: "Trade License + TIN", status: "Approved" },
  { id: "v4", companyName: "Ruposhi Fiber & Pack Co.", submittedOn: "09 Jul 2025", documents: "Trade License only", status: "Rejected" },
  { id: "v5", companyName: "Chittagong Bag Industries", submittedOn: "08 Jul 2025", documents: "Trade License + TIN", status: "Pending" },
];

/**
 * Ranks active listings against a buyer requirement.
 * Score weights: price vs target (50%), delivery speed (30%), verified status (20%).
 */
export function computeMatches(requirement: BuyerRequirement, listings: Listing[]): Match[] {
  const candidates = listings.filter(
    (l) => l.status === "Active" && l.category === requirement.category && l.material === requirement.material
  );

  const maxDeliveryDays = Math.max(1, requirement.deadlineDays);

  const matches = candidates.map((listing) => {
    const priceScore = requirement.targetPricePerKg > 0
      ? Math.max(0, Math.min(1, requirement.targetPricePerKg / listing.pricePerKg))
      : 0.5;
    const deliveryScore = Math.max(0, Math.min(1, maxDeliveryDays / Math.max(listing.deliveryDays, 1)));
    const verifiedScore = listing.supplierVerified ? 1 : 0.4;

    const score = Math.round((priceScore * 0.5 + deliveryScore * 0.3 + verifiedScore * 0.2) * 100);
    return { listing, score: Math.min(99, Math.max(1, score)) };
  });

  return matches.sort((a, b) => b.score - a.score);
}
