"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/favorites-context";
import { cn } from "@/lib/utils";

export function FavoriteHeartButton({
  propertyId,
  buttonClassName,
  iconClassName,
}: {
  propertyId: string;
  buttonClassName?: string;
  iconClassName?: string;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(propertyId);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(propertyId);
      }}
      aria-pressed={favorite}
      aria-label={favorite ? "Remove from saved properties" : "Save property"}
      className={buttonClassName}
    >
      <motion.span
        className="flex"
        animate={favorite ? { scale: [1, 1.4, 1] } : { scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Heart className={cn(iconClassName, favorite && "fill-gold text-gold")} strokeWidth={1.75} />
      </motion.span>
    </motion.button>
  );
}
