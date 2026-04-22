"use client";

import { Snowflake, Cookie, Pill, Wheat } from "lucide-react";

const categoryIcons: Record<string, React.ElementType> = {
  kibble: Wheat,
  snowflake: Snowflake,
  bone: Cookie,
  pill: Pill,
};

interface CategoryNavProps {
  categories: { id: string; label: string; labelZh: string; icon: string }[];
  activeCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export function CategoryNav({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryNavProps) {
  return (
    <div className="flex items-center justify-center gap-4 sm:gap-8 flex-wrap">
      {categories.map((cat) => {
        const Icon = categoryIcons[cat.icon] || Wheat;
        const isActive = activeCategory === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() =>
              onCategoryChange(isActive ? null : cat.id)
            }
            className={`flex flex-col items-center gap-2 group transition-all ${
              isActive ? "scale-105" : "hover:scale-105"
            }`}
          >
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center transition-all shadow-sm ${
                isActive
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "bg-white text-foreground group-hover:bg-primary/10 group-hover:text-primary border border-border/50"
              }`}
            >
              <Icon size={28} strokeWidth={1.5} />
            </div>
            <div className="text-center">
              <span
                className={`text-xs font-semibold block transition-colors ${
                  isActive ? "text-primary" : "text-foreground"
                }`}
              >
                {cat.label}
              </span>
              <span className="text-[10px] text-muted">{cat.labelZh}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
