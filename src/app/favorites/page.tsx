import type { Metadata } from "next";
import { FavoritesClient } from "@/components/favorites-client";

export const metadata: Metadata = {
  title: "Saved Properties",
  description: "Properties you've saved for later, stored on this device.",
  robots: { index: false },
};

export default function FavoritesPage() {
  return <FavoritesClient />;
}
