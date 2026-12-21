"use client";

import { useState } from "react";

export default function WishlistButton({ itemName }: { itemName: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      aria-label={
        saved
          ? `Remove ${itemName} from wishlist`
          : `Add ${itemName} to wishlist`
      }
      aria-pressed={saved}
      onClick={() => setSaved((value) => !value)}
      className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface border border-light-outline-variant hover:text-error flex items-center justify-center transition-colors duration-state-change ${
        saved ? "text-error" : "text-light-on-surface-variant"
      }`}
    >
      <span
        className="material-symbols-outlined text-[18px]"
        aria-hidden="true"
        style={{
          fontVariationSettings: `'FILL' ${saved ? 1 : 0}`,
        }}
      >
        favorite
      </span>
    </button>
  );
}
