"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
  User,
} from "lucide-react";

const navItems = [
  {
    label: "Shop",
    href: "/products",
    children: [
      { label: "Dry Food", href: "/products?category=dry-food" },
      { label: "Freeze Dried", href: "/products?category=freeze-dried" },
      { label: "Treats", href: "/products?category=treats" },
      { label: "Supplements", href: "/products?category=supplements" },
    ],
  },
  { label: "Our Story", href: "#story" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Charity", href: "#charity" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-primary text-white text-center py-2 px-4 text-sm font-medium">
        <span className="hidden sm:inline">
          Slow-baked with 60%+ fresh meat | 100% Natural | Every purchase feeds a shelter pet
        </span>
        <span className="sm:hidden">100% Natural | Every purchase feeds a shelter pet</span>
      </div>

      <header className="sticky top-0 z-50 glass border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 -ml-2 text-foreground hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div className="hidden sm:block">
                <span
                  className="text-xl font-bold text-foreground tracking-tight"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Notti
                </span>
                <span className="text-xs block -mt-1 text-muted tracking-widest uppercase">
                  Pet Food
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) =>
                item.children ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setShopOpen(true)}
                    onMouseLeave={() => setShopOpen(false)}
                  >
                    <Link
                      href={item.href}
                      className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${shopOpen ? "rotate-180" : ""}`}
                      />
                    </Link>
                    {shopOpen && (
                      <div className="absolute top-full left-0 pt-2 animate-fade-in-up">
                        <div className="bg-white rounded-xl shadow-xl border border-border/50 py-2 min-w-[180px]">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="block px-4 py-2.5 text-sm text-foreground hover:bg-sage-light hover:text-primary transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:gap-3">
              <button className="p-2 text-foreground hover:text-primary transition-colors hidden sm:block">
                <Search size={20} />
              </button>
              <button className="p-2 text-foreground hover:text-primary transition-colors hidden sm:block">
                <User size={20} />
              </button>
              <button className="p-2 text-foreground hover:text-primary transition-colors">
                <Heart size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border/50 bg-white animate-fade-in-up">
            <nav className="px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    href={item.href}
                    className="block px-3 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-sage-light rounded-lg transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-3 py-2 text-sm text-muted hover:text-primary transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
