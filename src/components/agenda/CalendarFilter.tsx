"use client";

import type { CalendarSource } from "@/content/events";

type CalendarFilterProps = {
  sources: CalendarSource[];
  colorMap: Map<string, string>;
  hiddenSlugs: Set<string>;
  onToggle: (slug: string) => void;
};

export function CalendarFilter({
  sources,
  colorMap,
  hiddenSlugs,
  onToggle,
}: CalendarFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {sources.map((source) => {
        const color = colorMap.get(source.label);
        const isHidden = hiddenSlugs.has(source.slug);
        return (
          <button
            key={source.slug}
            type="button"
            onClick={() => onToggle(source.slug)}
            aria-pressed={!isHidden}
            className={`cursor-pointer rounded-full border px-3 py-1 text-sm text-foreground transition-all ${
              isHidden ? "opacity-45 grayscale" : "opacity-100 hover:opacity-90"
            }`}
            style={{
              backgroundColor: color,
              borderColor: color,
            }}
          >
            {source.label}
          </button>
        );
      })}
    </div>
  );
}
