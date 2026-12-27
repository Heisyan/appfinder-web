"use client";

import { m } from "motion/react";
import { layoutSpring, softSpring } from "@/lib/motion";
import type { AppResult } from "@/lib/schemas";
import { AppCard } from "./AppCard";
import { useSearchNavigation } from "./SearchTransitionContext";

type ResultsGridProps = {
  apps: AppResult[];
};

// No AnimatePresence here on purpose. With `cacheComponents`, Next.js keeps this
// page mounted but hidden after leaving it. When it is shown again with new
// results, the exit animation of the old cards never finishes, so they stay in
// the grid at opacity 0 and push the new results below the fold.
export function ResultsGrid({ apps }: ResultsGridProps) {
  const { isPending } = useSearchNavigation();

  return (
    <m.div
      animate={{ opacity: isPending ? 0.6 : 1 }}
      transition={{ duration: 0.15 }}
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      {apps.map((app, idx) => (
        <m.div
          key={app.doc_id}
          layout
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            layout: layoutSpring,
            opacity: { ...softSpring, delay: Math.min(idx, 11) * 0.04 },
            y: { ...softSpring, delay: Math.min(idx, 11) * 0.04 },
          }}
          className="min-w-0"
        >
          <AppCard app={app} />
        </m.div>
      ))}
    </m.div>
  );
}
