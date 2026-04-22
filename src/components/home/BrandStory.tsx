"use client";

import { motion } from "framer-motion";
import { FlameKindling, Eye, Leaf, Heart } from "lucide-react";

const values = [
  {
    icon: FlameKindling,
    title: "Slow-Baked",
    description:
      "Low-temperature baking preserves nutrients while creating irresistible flavors your pet will love.",
  },
  {
    icon: Eye,
    title: "Transparent",
    description:
      "Every ingredient listed, every source traceable. We believe you deserve to know exactly what's in the bowl.",
  },
  {
    icon: Leaf,
    title: "Natural",
    description:
      "No artificial colors, flavors, or preservatives. Just real, wholesome food the way nature intended.",
  },
  {
    icon: Heart,
    title: "Charitable",
    description:
      "Every purchase feeds a shelter pet. Because every animal deserves a full belly and a warm bed.",
  },
];

export function BrandStory() {
  return (
    <section id="story" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=1000&fit=crop"
                alt="Dogs playing outdoors"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-lg max-w-[200px]">
              <p className="text-3xl font-bold text-primary">60%+</p>
              <p className="text-sm text-muted mt-1">fresh meat in every recipe</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Our Philosophy
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Food made with intention, served with love
            </h2>
            <p className="text-muted leading-relaxed mb-8">
              We started Notti because we couldn&apos;t find pet food we&apos;d feel
              proud serving. So we built our own kitchen, sourced the freshest
              ingredients, and slow-baked every batch to perfection. Today, every
              bag carries that same founder&apos;s promise: nutrition your pet
              craves, quality you can trust.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <value.icon size={20} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
