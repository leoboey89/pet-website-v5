"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Leaf, Heart, Star } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream via-background to-sage-light">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sage/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles size={16} />
              <span>Slow-baked with real ingredients</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.1] mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Nutrition
              <br />
              they <span className="gradient-text">deserve</span>,
              <br />
              love they{" "}
              <span className="relative">
                feel
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M2 8C40 2 80 2 100 6C120 10 160 4 198 8"
                    stroke="#e07a5f"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg text-muted max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Every bag of Notti is slow-baked with fresh, wholesome ingredients.
              Because your furry family deserves food made with the same care
              you&apos;d put into your own meals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-2xl font-semibold text-base transition-all hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0"
              >
                Shop Now
                <ArrowRight size={18} />
              </Link>
              <Link
                href="#story"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-foreground px-8 py-4 rounded-2xl font-semibold text-base border border-border transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                Our Story
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              {[
                { icon: Leaf, text: "100% Natural" },
                { icon: Shield, text: "Vet Approved" },
                { icon: Sparkles, text: "Slow Baked" },
              ].map((badge) => (
                <div
                  key={badge.text}
                  className="flex items-center gap-2 text-sm text-muted"
                >
                  <badge.icon size={16} className="text-primary" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Background circle */}
              <div className="absolute inset-8 bg-gradient-to-br from-primary/10 to-sage/20 rounded-full" />

              {/* Main image */}
              <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=800&fit=crop"
                  alt="Happy dog with Notti pet food"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating card - rating */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -right-4 top-1/4 glass rounded-2xl p-4 shadow-lg z-20"
              >
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className="fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold">4.8</span>
                </div>
                <p className="text-xs text-muted mt-1">2,400+ happy pets</p>
              </motion.div>

              {/* Floating card - charity */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -left-4 bottom-1/4 glass rounded-2xl p-4 shadow-lg z-20"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-badge-charity/10 rounded-full flex items-center justify-center">
                    <Heart size={16} className="text-badge-charity fill-badge-charity" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">12,000 meals</p>
                    <p className="text-xs text-muted">donated to shelters</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
