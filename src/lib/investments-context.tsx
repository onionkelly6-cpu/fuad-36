"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import type { InvestmentPledge } from "@/lib/types";

const STORAGE_KEY = "chesterfield-homes:investment-pledges";
const emptySnapshot: InvestmentPledge[] = [];
const listeners = new Set<() => void>();

function readFromStorage(): InvestmentPledge[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : emptySnapshot;
  } catch {
    return emptySnapshot;
  }
}

let snapshot: InvestmentPledge[] = typeof window === "undefined" ? emptySnapshot : readFromStorage();

function setSnapshot(next: InvestmentPledge[]) {
  snapshot = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  listeners.forEach((listener) => listener());
}

function addPledgeGlobal(pledge: InvestmentPledge) {
  setSnapshot([pledge, ...snapshot]);
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return emptySnapshot;
}

interface InvestmentsContextValue {
  pledges: InvestmentPledge[];
  addPledge: (pledge: InvestmentPledge) => void;
}

const InvestmentsContext = createContext<InvestmentsContextValue | null>(null);

export function InvestmentsProvider({ children }: { children: ReactNode }) {
  const pledges = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const value: InvestmentsContextValue = {
    pledges,
    addPledge: addPledgeGlobal,
  };

  return <InvestmentsContext.Provider value={value}>{children}</InvestmentsContext.Provider>;
}

export function useInvestments() {
  const context = useContext(InvestmentsContext);
  if (!context) throw new Error("useInvestments must be used within an InvestmentsProvider");
  return context;
}
