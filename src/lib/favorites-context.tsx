"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

const STORAGE_KEY = "chesterfield-homes:favorites";
const emptySnapshot: string[] = [];
const listeners = new Set<() => void>();

function readFromStorage(): string[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : emptySnapshot;
  } catch {
    return emptySnapshot;
  }
}

let snapshot: string[] = typeof window === "undefined" ? emptySnapshot : readFromStorage();

function setSnapshot(next: string[]) {
  snapshot = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  listeners.forEach((listener) => listener());
}

function toggleFavoriteGlobal(id: string) {
  setSnapshot(
    snapshot.includes(id) ? snapshot.filter((favId) => favId !== id) : [...snapshot, id]
  );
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

interface FavoritesContextValue {
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const favorites = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const value: FavoritesContextValue = {
    favorites,
    isFavorite: (id) => favorites.includes(id),
    toggleFavorite: toggleFavoriteGlobal,
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used within a FavoritesProvider");
  return context;
}
