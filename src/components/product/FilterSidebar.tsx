"use client";

import { useState } from "react";
import { ChevronDown, X, SlidersHorizontal } from "lucide-react";
import { filterOptions } from "@/data/products";

interface Filters {
  lifeStage: string[];
  bodySize: string[];
  protein: string[];
  benefits: string[];
}

interface FilterSidebarProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  resultCount: number;
}

function FilterSection({
  title,
  titleZh,
  children,
  defaultOpen = true,
}: {
  title: string;
  titleZh: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border/50 pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-left py-1 group"
      >
        <div>
          <span className="font-semibold text-sm text-foreground">{title}</span>
          <span className="text-xs text-muted ml-2">{titleZh}</span>
        </div>
        <ChevronDown
          size={16}
          className={`text-muted transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <div className="mt-3 space-y-2">{children}</div>}
    </div>
  );
}

export function FilterSidebar({
  filters,
  onFiltersChange,
  resultCount,
}: FilterSidebarProps) {
  const toggleFilter = (
    category: keyof Filters,
    value: string
  ) => {
    const current = filters[category];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onFiltersChange({ ...filters, [category]: updated });
  };

  const clearAll = () => {
    onFiltersChange({
      lifeStage: [],
      bodySize: [],
      protein: [],
      benefits: [],
    });
  };

  const activeCount =
    filters.lifeStage.length +
    filters.bodySize.length +
    filters.protein.length +
    filters.benefits.length;

  return (
    <div className="bg-white rounded-2xl border border-border/50 p-5">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-primary" />
          <h3 className="font-bold text-foreground">Filter</h3>
          {activeCount > 0 && (
            <span className="w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center font-bold">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            onClick={clearAll}
            className="text-xs text-accent hover:text-accent-dark font-medium flex items-center gap-1 transition-colors"
          >
            <X size={12} />
            Clear all
          </button>
        )}
      </div>

      <p className="text-xs text-muted mb-5">{resultCount} products found</p>

      <FilterSection title="Life Stage" titleZh="生命阶段">
        {filterOptions.lifeStage.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <input
              type="checkbox"
              className="filter-checkbox"
              checked={filters.lifeStage.includes(opt.value)}
              onChange={() => toggleFilter("lifeStage", opt.value)}
            />
            <span className="text-sm text-foreground group-hover:text-primary transition-colors">
              {opt.label}
            </span>
            <span className="text-xs text-muted">{opt.labelZh}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Body Size" titleZh="生理体型">
        {filterOptions.bodySize.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <input
              type="checkbox"
              className="filter-checkbox"
              checked={filters.bodySize.includes(opt.value)}
              onChange={() => toggleFilter("bodySize", opt.value)}
            />
            <span className="text-sm text-foreground group-hover:text-primary transition-colors">
              {opt.label}
            </span>
            <span className="text-xs text-muted">{opt.labelZh}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Protein" titleZh="肉类蛋白">
        {filterOptions.protein.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <input
              type="checkbox"
              className="filter-checkbox"
              checked={filters.protein.includes(opt.value)}
              onChange={() => toggleFilter("protein", opt.value)}
            />
            <span className="text-sm text-foreground group-hover:text-primary transition-colors">
              {opt.label}
            </span>
            <span className="text-xs text-muted">{opt.labelZh}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Benefits" titleZh="功能诉求" defaultOpen={false}>
        {filterOptions.benefits.map((opt) => (
          <label
            key={opt.value}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <input
              type="checkbox"
              className="filter-checkbox"
              checked={filters.benefits.includes(opt.value)}
              onChange={() => toggleFilter("benefits", opt.value)}
            />
            <span className="text-sm text-foreground group-hover:text-primary transition-colors">
              {opt.label}
            </span>
            <span className="text-xs text-muted">{opt.labelZh}</span>
          </label>
        ))}
      </FilterSection>
    </div>
  );
}
