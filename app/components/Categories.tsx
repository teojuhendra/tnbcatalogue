"use client";

import { useState } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import ProductCard from "./ProductCard";

// Define Product type to enforce images as Record<string, string>
type Product = {
  title: string;
  description: string;
  size: string;
  images: Record<string, string>;
};

const womenProducts: Product[] = [
  {
    title: "Elegant Blazer",
    description: "Modern minimalist outfit for professional settings.",
    size: "S - XL",
    images: {
      red: "https://picsum.photos/id/1005/800/1000",
      blue: "https://picsum.photos/id/1027/800/1000",
      black: "https://picsum.photos/id/1059/800/1000",
    },
  },
  {
    title: "Floral Summer Dress",
    description: "Lightweight breathable fabric with a vintage print.",
    size: "XS - L",
    images: {
      yellow: "https://picsum.photos/id/1005/800/1000",
      pink: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
      white:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    title: "High-Rise Skinny Jeans",
    description: "Stretch denim with a classic silhouette.",
    size: "24 - 32",
    images: {
      indigo: "https://picsum.photos/id/1074/800/1000",
      blue: "https://picsum.photos/id/1084/800/1000",
      black:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    title: "Oversized Cashmere Sweater",
    description: "Luxuriously soft knit for cold weather comfort.",
    size: "S - XXL",
    images: {
      beige: "https://picsum.photos/id/1059/800/1000",
      grey: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=800&q=80",
      cream:
        "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    title: "Leather Biker Jacket",
    description: "Premium faux leather with metallic hardware.",
    size: "M - L",
    images: {
      black:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      brown:
        "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=800&q=80",
      tan: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    title: "Silk Midi Skirt",
    description: "Flowy satin finish for evening wear.",
    size: "S - XL",
    images: {
      emerald:
        "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
      champagne:
        "https://images.unsplash.com/photo-1609357940147-a735bb73ec5f?auto=format&fit=crop&w=800&q=80",
      burgundy:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
    },
  },
];

const menProducts: Product[] = [
  {
    title: "Tailored Oxford Shirt",
    description: "Classic button-down in crisp cotton fabric.",
    size: "S - XXL",
    images: {
      red: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80",
      blue: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
      black:
        "https://images.unsplash.com/photo-1475189778702-5ec9941484ae?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    title: "Slim Fit Chinos",
    description: "Versatile cotton trousers for smart-casual looks.",
    size: "28 - 40",
    images: {
      yellow:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      pink: "https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=800&q=80",
      white:
        "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    title: "Denim Trucker Jacket",
    description: "Rugged outer layer with reinforced stitching.",
    size: "M - XL",
    images: {
      indigo:
        "https://images.unsplash.com/photo-1467987506553-8f3916508521?auto=format&fit=crop&w=800&q=80",
      blue: "https://images.unsplash.com/photo-1444065381814-865dc9da92c0?auto=format&fit=crop&w=800&q=80",
      black:
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    title: "Graphic Crewneck Tee",
    description: "Soft jersey cotton with a modern chest print.",
    size: "S - 3XL",
    images: {
      beige:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      grey: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
      cream:
        "https://images.unsplash.com/photo-1451481454041-104482d8e284?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    title: "Heavyweight Parka",
    description: "Water-resistant shell with faux fur trim hood.",
    size: "L - XXL",
    images: {
      black:
        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80",
      brown:
        "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
      tan: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
    },
  },
  {
    title: "Merino Wool Cardigan",
    description: "Layering essential with premium button closure.",
    size: "M - XL",
    images: {
      emerald:
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
      champagne:
        "https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=800&q=80",
      burgundy:
        "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80",
    },
  },
];

export default function Categories() {
  const [activeTab, setActiveTab] = useState<"women" | "men">("women");

  const products = activeTab === "women" ? womenProducts : menProducts;

  return (
    <section id="categories" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-purple-500">
              Collections
            </p>

            <h2 className="mt-3 text-4xl font-bold text-black">
              Featured Categories
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex items-center rounded-full border border-gray-200 bg-gray-100 p-1">
            <button
              onClick={() => setActiveTab("women")}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${
                activeTab === "women"
                  ? "bg-black text-white shadow"
                  : "text-gray-500"
              }`}
            >
              Women
            </button>

            <button
              onClick={() => setActiveTab("men")}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${
                activeTab === "men"
                  ? "bg-black text-white shadow"
                  : "text-gray-500"
              }`}
            >
              Men
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative mt-14">
          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: ".category-next",
              prevEl: ".category-prev",
            }}
            spaceBetween={24}
            slidesPerView={1.2}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
          >
            {products.map((product, index) => (
              <SwiperSlide key={index}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation */}
          <button className="category-prev absolute -left-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white shadow-md transition hover:scale-110">
            <ChevronLeft size={20} />
          </button>

          <button className="category-next absolute -right-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white shadow-md transition hover:scale-110">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
