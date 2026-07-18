import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { BuyerRequirement, Lang, Listing, Match, User, VerificationRequest, VerificationStatus } from "../lib/types";
import { computeMatches, INITIAL_LISTINGS, INITIAL_VERIFICATION_QUEUE } from "../lib/mockData";

const STORAGE_KEY = "polymatch_state_v1";

interface PersistedState {
  lang: Lang;
  currentUser: User | null;
  listings: Listing[];
  verificationQueue: VerificationRequest[];
  lastRequirement: BuyerRequirement | null;
}

function defaultState(): PersistedState {
  return {
    lang: "en",
    currentUser: null,
    listings: INITIAL_LISTINGS,
    verificationQueue: INITIAL_VERIFICATION_QUEUE,
    lastRequirement: null,
  };
}

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

type NewListingInput = Pick<
  Listing,
  "category" | "material" | "dailyOutputKg" | "moqKg" | "pricePerKg" | "deliveryDays"
>;

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;

  currentUser: User | null;
  login: (user: User) => void;
  logout: () => void;

  listings: Listing[];
  myListings: Listing[];
  addListing: (listing: NewListingInput) => void;
  toggleListingStatus: (id: string) => void;
  removeListing: (id: string) => void;

  verificationQueue: VerificationRequest[];
  setVerificationStatus: (id: string, status: VerificationStatus) => void;

  lastRequirement: BuyerRequirement | null;
  lastMatches: Match[];
  submitRequirement: (req: BuyerRequirement) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const login = (user: User) => setState((s) => ({ ...s, currentUser: user }));
  const logout = () => setState((s) => ({ ...s, currentUser: null }));
  const setLang = (lang: Lang) => setState((s) => ({ ...s, lang }));

  const addListing = (listing: NewListingInput) => {
    setState((s) => {
      if (!s.currentUser) return s;
      const newListing: Listing = {
        ...listing,
        id: `l_${Date.now()}`,
        supplierId: s.currentUser.email,
        supplierName: s.currentUser.companyName,
        supplierLocation: s.currentUser.location || "Dhaka",
        supplierVerified: true,
        status: "Active",
      };
      return { ...s, listings: [newListing, ...s.listings] };
    });
  };

  const toggleListingStatus = (id: string) => {
    setState((s) => ({
      ...s,
      listings: s.listings.map((l) =>
        l.id === id ? { ...l, status: l.status === "Active" ? "Paused" : "Active" } : l
      ),
    }));
  };

  const removeListing = (id: string) => {
    setState((s) => ({ ...s, listings: s.listings.filter((l) => l.id !== id) }));
  };

  const setVerificationStatus = (id: string, status: VerificationStatus) => {
    setState((s) => ({
      ...s,
      verificationQueue: s.verificationQueue.map((v) => (v.id === id ? { ...v, status } : v)),
    }));
  };

  const submitRequirement = (req: BuyerRequirement) => {
    setState((s) => ({ ...s, lastRequirement: req }));
  };

  const lastMatches = useMemo(
    () => (state.lastRequirement ? computeMatches(state.lastRequirement, state.listings) : []),
    [state.lastRequirement, state.listings]
  );

  const myListings = useMemo(
    () => state.listings.filter((l) => l.supplierId === state.currentUser?.email),
    [state.listings, state.currentUser]
  );

  const value: AppContextValue = {
    lang: state.lang,
    setLang,
    currentUser: state.currentUser,
    login,
    logout,
    listings: state.listings,
    myListings,
    addListing,
    toggleListingStatus,
    removeListing,
    verificationQueue: state.verificationQueue,
    setVerificationStatus,
    lastRequirement: state.lastRequirement,
    lastMatches,
    submitRequirement,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
