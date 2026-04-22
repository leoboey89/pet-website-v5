"use client";

import { motion } from "framer-motion";
import { Heart, Users, Package } from "lucide-react";

const stats = [
  { value: "12,000+", label: "Meals Donated", icon: Package },
  { value: "25", label: "Partner Shelters", icon: Users },
  { value: "100g", label: "Per Bag Donated", icon: Heart },
];

export function CharitySection() {
  return (
    <section id="charity" className="py-20 bg-gradient-to-br from-primary-dark to-primary text-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Heart size={16} className="fill-white" />
            <span>Every purchase makes a difference</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Feeding love forward
          </h2>
          <p className="text-white/70 leading-relaxed">
            For every bag of Notti you purchase, we donate 100g of fresh
            slow-baked food to shelter animals in your name. Together, we&apos;re
            building a world where no pet goes hungry.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon size={24} />
              </div>
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-white/60 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
