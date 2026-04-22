"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Heart,
  Check,
  ChevronDown,
  ChevronRight,
  Leaf,
  Shield,
  Award,
  FlameKindling,
  Beef,
  Dna,
  FileText,
  Beaker,
  UtensilsCrossed,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

function Accordion({
  title,
  icon: Icon,
  children,
  defaultOpen = false,
  accentColor = "primary",
}: {
  title: string;
  icon: LucideIcon;
  children: React.ReactNode;
  defaultOpen?: boolean;
  accentColor?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`rounded-2xl border transition-all mb-3 overflow-hidden ${open ? "border-primary/30 bg-white shadow-sm" : "border-border/50 bg-gray-50/50 hover:border-primary/20"}`}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 w-full p-4 text-left group"
      >
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${open ? "bg-primary/10" : "bg-gray-100 group-hover:bg-primary/10"}`}>
          <Icon size={18} className={`transition-colors ${open ? "text-primary" : "text-muted group-hover:text-primary"}`} />
        </div>
        <span className={`font-semibold flex-1 transition-colors ${open ? "text-primary" : "text-foreground group-hover:text-primary"}`}>
          {title}
        </span>
        <ChevronDown
          size={18}
          className={`text-muted transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 animate-fade-in-up" style={{ animationDuration: "0.3s" }}>
          {children}
        </div>
      )}
    </div>
  );
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [liked, setLiked] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-muted">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link
            href="/products"
            className="hover:text-primary transition-colors"
          >
            Shop
          </Link>
          <ChevronRight size={14} />
          <span className="text-foreground font-medium">{product.name}</span>
        </nav>
      </div>

      {/* Product Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Main Image */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-100 border border-border/50 mb-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {/* Tags */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${
                      tag === "best-seller"
                        ? "bg-badge-best text-white"
                        : tag === "new"
                        ? "bg-badge-new text-white"
                        : "bg-badge-charity text-white"
                    }`}
                  >
                    {tag === "best-seller"
                      ? "Best Seller"
                      : tag === "new"
                      ? "New"
                      : "Charity Support"}
                  </span>
                ))}
              </div>

              {/* Wishlist */}
              <button
                onClick={() => setLiked(!liked)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${
                  liked
                    ? "bg-accent text-white scale-110"
                    : "bg-white text-foreground hover:bg-accent hover:text-white"
                }`}
              >
                <Heart
                  size={18}
                  className={liked ? "fill-white" : ""}
                />
              </button>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      i === selectedImage
                        ? "border-primary shadow-md"
                        : "border-border/50 hover:border-primary/50"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right: Product Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            {/* Title */}
            <div className="mb-6">
              <p className="text-sm text-muted mb-1">{product.nameZh}</p>
              <h1
                className="text-2xl sm:text-3xl font-bold text-foreground mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {product.name}
              </h1>
              <p className="text-muted">{product.subtitle}</p>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < Math.floor(product.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "fill-gray-200 text-gray-200"
                      }
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold">{product.rating}</span>
                <span className="text-sm text-muted">
                  ({product.reviews} reviews)
                </span>
              </div>
            </div>

            {/* Available Sizes */}
            <div className="mb-5">
              <p className="text-sm font-semibold text-foreground mb-2">
                Available Sizes / 规格
              </p>
              <div className="flex flex-wrap gap-2">
                {product.weights.map((w) => (
                  <span
                    key={w.label}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium border border-border/50 text-foreground bg-gray-50"
                  >
                    {w.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Available Flavors */}
            {product.flavors.length > 1 && (
              <div className="mb-5">
                <p className="text-sm font-semibold text-foreground mb-2">
                  Flavors / 口味
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.flavors.map((flavor) => (
                    <span
                      key={flavor}
                      className="px-4 py-2.5 rounded-xl text-sm font-medium border border-border/50 text-foreground bg-gray-50"
                    >
                      {flavor}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Charity Transparency */}
            <div className="bg-gradient-to-r from-badge-charity/5 to-accent/5 rounded-2xl p-4 mb-4 border border-badge-charity/20">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-badge-charity/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Heart size={20} className="text-badge-charity" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Charity Power 公益力量
                  </p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Every purchase of this product donates{" "}
                    <span className="font-semibold text-badge-charity">
                      {product.charityAmount}
                    </span>{" "}
                    of slow-baked fresh food to shelter animals in your name.
                  </p>
                </div>
              </div>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-4 text-xs text-muted mb-8">
              <div className="flex items-center gap-1.5">
                <Leaf size={14} className="text-primary" />
                <span>100% Natural Ingredients</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield size={14} className="text-primary" />
                <span>Vet Approved Formula</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award size={14} className="text-primary" />
                <span>Slow-Baked Quality</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="space-y-0">
              <Accordion title="Product Description 产品介绍" icon={FileText} defaultOpen>
                <ul className="space-y-3">
                  {product.description.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-muted"
                    >
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={12} className="text-primary" />
                      </div>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </Accordion>

              <Accordion title="Ingredients & Nutrition 成分与营养" icon={Beaker}>
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Wheat size={14} className="text-primary" />
                      <h4 className="text-sm font-semibold text-foreground">
                        Ingredients
                      </h4>
                    </div>
                    <div className="bg-cream/60 rounded-xl p-4 border border-warm/50">
                      <p className="text-sm text-muted leading-relaxed">
                        {product.ingredients}
                      </p>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Beaker size={14} className="text-primary" />
                      <h4 className="text-sm font-semibold text-foreground">
                        Guaranteed Analysis
                      </h4>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {product.nutrition.map((n) => (
                        <div
                          key={n.label}
                          className="flex justify-between items-center bg-gradient-to-r from-sage-light/30 to-cream/30 rounded-xl px-4 py-3 border border-sage/20"
                        >
                          <span className="text-xs text-muted">{n.label}</span>
                          <span className="text-xs font-bold text-primary">
                            {n.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Accordion>

              <Accordion title="Feeding Guide 喂养指南" icon={UtensilsCrossed}>
                <div className="overflow-hidden rounded-xl border border-primary/15 shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-primary/5">
                        <th className="text-left px-5 py-3 text-xs font-bold text-primary uppercase tracking-wider">
                          Dog Weight
                        </th>
                        <th className="text-left px-5 py-3 text-xs font-bold text-primary uppercase tracking-wider">
                          Daily Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.feedingGuide.map((row, i) => (
                        <tr
                          key={i}
                          className={`border-t border-border/30 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
                        >
                          <td className="px-5 py-3 text-sm text-foreground font-medium">
                            {row.weight}
                          </td>
                          <td className="px-5 py-3 text-sm text-primary font-semibold">
                            {row.daily}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted mt-3 italic">
                  Adjust portions based on your dog&apos;s activity level, age, and body condition. Fresh water should always be available.
                </p>
              </Accordion>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Selling Points */}
      <section className="bg-white py-16 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-2xl font-bold text-center text-foreground mb-10"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Why pets love Notti
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {([
              {
                icon: FlameKindling,
                title: "Slow-Baked",
                desc: "Low-temperature baking preserves nutrients and unlocks natural flavors",
              },
              {
                icon: Beef,
                title: "60%+ Fresh Meat",
                desc: "Real, traceable protein sources — never meals or by-products",
              },
              {
                icon: Dna,
                title: "Probiotics",
                desc: "Added prebiotics and probiotics for optimal digestive health",
              },
              {
                icon: Leaf,
                title: "100% Natural",
                desc: "No artificial colors, flavors, or preservatives — ever",
              },
            ] as { icon: LucideIcon; title: string; desc: string }[]).map((point) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-2xl bg-cream/50 hover:bg-cream transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <point.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {point.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  {point.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              className="text-2xl font-bold text-foreground mb-8"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              You may also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
