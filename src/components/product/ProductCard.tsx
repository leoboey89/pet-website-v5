"use client";

import Link from "next/link";
import { Heart, Star, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Product } from "@/data/products";

const tagStyles = {
  "best-seller": "bg-badge-best text-white",
  new: "bg-badge-new text-white",
  charity: "bg-badge-charity text-white",
};

const tagLabels = {
  "best-seller": "Best Seller",
  new: "New",
  charity: "Charity",
};

export function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-border/50 product-card-hover">
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="block relative aspect-square overflow-hidden bg-gray-100"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Tags */}
        {product.tags.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${tagStyles[tag]}`}
              >
                {tagLabels[tag]}
              </span>
            ))}
          </div>
        )}

        {/* Quick actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.preventDefault();
              setLiked(!liked);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors ${
              liked ? "bg-accent text-white" : "bg-white text-foreground hover:bg-accent hover:text-white"
            }`}
          >
            <Heart size={16} className={liked ? "fill-white" : ""} />
          </button>
        </div>

        {/* View details overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <span className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white py-2.5 rounded-xl font-medium text-sm transition-colors">
            View Details
            <ArrowRight size={16} />
          </span>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className={
                  i < Math.floor(product.rating) ? "fill-amber-400" : "fill-gray-200 text-gray-200"
                }
              />
            ))}
          </div>
          <span className="text-xs text-muted">({product.reviews})</span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="font-semibold text-foreground text-sm leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-muted">{product.subtitle}</p>
      </div>
    </div>
  );
}
