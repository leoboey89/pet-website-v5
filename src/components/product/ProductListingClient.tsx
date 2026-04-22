"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles, SlidersHorizontal, X, PawPrint } from "lucide-react";
import { products, categories } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { FilterSidebar } from "./FilterSidebar";
import { CategoryNav } from "./CategoryNav";

export function ProductListingClient() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    lifeStage: [] as string[],
    bodySize: [] as string[],
    protein: [] as string[],
    benefits: [] as string[],
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (activeCategory && product.category !== activeCategory) return false;
      if (
        filters.lifeStage.length > 0 &&
        !filters.lifeStage.some((f) => product.lifeStage.includes(f as never))
      )
        return false;
      if (
        filters.bodySize.length > 0 &&
        !filters.bodySize.some((f) => product.bodySize.includes(f as never))
      )
        return false;
      if (
        filters.protein.length > 0 &&
        !filters.protein.some((f) => product.protein.includes(f))
      )
        return false;
      if (
        filters.benefits.length > 0 &&
        !filters.benefits.some((f) => product.benefits.includes(f))
      )
        return false;
      return true;
    });
  }, [activeCategory, filters]);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-primary-dark via-primary to-primary-light text-white py-12 sm:py-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-1/4 w-60 h-60 bg-white/5 rounded-full translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles size={16} />
              <span>Premium Slow-Baked Nutrition</span>
            </div>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Nourish with purpose
            </h1>
            <p className="text-white/70 text-lg">
              Every recipe crafted with 60%+ fresh meat, slow-baked to perfection.
              Find the perfect match for your furry companion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Nav */}
      <section className="bg-white border-b border-border/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryNav
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-[280px] flex-shrink-0">
              <div className="sticky top-24">
                <FilterSidebar
                  filters={filters}
                  onFiltersChange={setFilters}
                  resultCount={filteredProducts.length}
                />
              </div>
            </div>

            {/* Products */}
            <div className="flex-1 min-w-0">
              {/* Mobile filter toggle */}
              <div className="lg:hidden mb-4">
                <button
                  onClick={() => setMobileFilterOpen(true)}
                  className="flex items-center gap-2 bg-white border border-border/50 px-4 py-2.5 rounded-xl text-sm font-medium text-foreground hover:border-primary transition-colors"
                >
                  <SlidersHorizontal size={16} />
                  Filters
                  {filters.lifeStage.length +
                    filters.bodySize.length +
                    filters.protein.length +
                    filters.benefits.length >
                    0 && (
                    <span className="w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center">
                      {filters.lifeStage.length +
                        filters.bodySize.length +
                        filters.protein.length +
                        filters.benefits.length}
                    </span>
                  )}
                </button>
              </div>

              {/* Results */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <PawPrint size={40} className="text-primary/30 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No products match your filters
                  </h3>
                  <p className="text-muted text-sm mb-4">
                    Try adjusting your filter criteria to find what you&apos;re looking for.
                  </p>
                  <button
                    onClick={() =>
                      setFilters({
                        lifeStage: [],
                        bodySize: [],
                        protein: [],
                        benefits: [],
                      })
                    }
                    className="text-primary hover:text-primary-dark font-medium text-sm transition-colors"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[320px] max-w-[85vw] bg-background overflow-y-auto animate-slide-in-left">
            <div className="p-4 border-b border-border/50 flex items-center justify-between sticky top-0 bg-background z-10">
              <h3 className="font-bold text-foreground">Filters</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 text-muted hover:text-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-4">
              <FilterSidebar
                filters={filters}
                onFiltersChange={setFilters}
                resultCount={filteredProducts.length}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
