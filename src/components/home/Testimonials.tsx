"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah L.",
    pet: "Max, Golden Retriever",
    avatar: "S",
    rating: 5,
    text: "Max's coat has never been shinier. We switched to the Salmon formula 3 months ago and the difference is incredible. Even our vet noticed!",
  },
  {
    name: "Ahmad R.",
    pet: "Bella, Shih Tzu",
    avatar: "A",
    rating: 5,
    text: "Bella is the pickiest eater but she goes crazy for the Duck & Salmon. The slow-baked texture is something she's never had before. Absolutely worth it.",
  },
  {
    name: "Michelle T.",
    pet: "Cooper, Labrador",
    avatar: "M",
    rating: 5,
    text: "The subscribe & save is a game changer. Never run out, always fresh, and the charity donation makes me feel good about every purchase.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Happy tails
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mt-2"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What pet parents say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow"
            >
              <Quote size={24} className="text-primary/20 mb-4" />
              <p className="text-foreground leading-relaxed mb-6">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">{t.name}</p>
                  <p className="text-xs text-muted">{t.pet}</p>
                </div>
                <div className="ml-auto flex text-amber-400 text-sm">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="fill-amber-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
