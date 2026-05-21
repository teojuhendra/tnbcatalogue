"use client";

import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

export type Product = {
  title: string;
  description: string;
  size: string;
  images: Record<string, string>;
};

export default function ProductCard({ product }: { product: Product }) {
  const colors = Object.keys(product.images);

  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const [qty, setQty] = useState(1);

  return (
    <div className="group relative overflow-hidden rounded-3xl">
      {/* Image */}
      <div className="relative h-[500px] w-full overflow-hidden rounded-3xl">
        <Image
          src={product.images[selectedColor] || "/placeholder-image.jpg"}
          alt={product.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10 transition-all duration-300 group-hover:bg-black/40" />

        {/* Hover Card */}
        <div className="absolute inset-x-6 bottom-6 translate-y-10 rounded-3xl bg-white/90 p-5 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="flex flex-col gap-5">
            {/* Top */}
            <div>
              <h3 className="text-lg font-bold text-black">{product.title}</h3>

              <p className="mt-1 text-sm text-gray-500">
                {product.description}
              </p>
            </div>

            {/* Size */}
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>Size: {product.size}</span>
            </div>

            {/* Colors */}
            <div className="flex items-center gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`h-6 w-6 rounded-full border-2 transition-all duration-300 ${
                    selectedColor === color
                      ? "scale-110 border-black"
                      : "border-white"
                  }`}
                  style={{
                    backgroundColor: color,
                  }}
                />
              ))}
            </div>

            {/* Bottom */}
            <div className="flex items-center justify-between">
              {/* Qty */}
              <div className="flex items-center rounded-full border border-gray-200 bg-white">
                <button
                  onClick={() => setQty((prev) => (prev > 1 ? prev - 1 : 1))}
                  className="flex h-10 w-10 items-center justify-center text-gray-600 transition hover:text-black"
                >
                  <Minus size={16} />
                </button>

                <span className="min-w-[30px] text-center text-sm font-medium">
                  {qty}
                </span>

                <button
                  onClick={() => setQty((prev) => prev + 1)}
                  className="flex h-10 w-10 items-center justify-center text-gray-600 transition hover:text-black"
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Buy */}
              <button className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:scale-105">
                Buy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
