import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, Fuel, Settings, SlidersHorizontal, ChevronDown } from "lucide-react";

const PRODUCTS = [
  { id: 1, name: "Premium Petrol",  price: 105,  originalPrice: 110,  discount: 5,  unit: "liter", category: "fuel",  rating: 4.8, reviews: 2341, badge: "Best Seller", image: "https://images.unsplash.com/photo-1611016186353-9af58c69a533?w=600&q=80",  description: "High-octane fuel for peak engine performance" },
  { id: 2, name: "Diesel Pro",      price: 95,   originalPrice: 100,  discount: 5,  unit: "liter", category: "fuel",  rating: 4.7, reviews: 1870, badge: null,          image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&q=80",  description: "Ultra-low sulphur diesel for all diesel engines" },
  { id: 3, name: "Oil Filter",      price: 450,  originalPrice: 500,  discount: 10, unit: "piece", category: "spare", rating: 4.6, reviews: 934,  badge: "10% OFF",     image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80",  description: "OEM-grade filtration for engine longevity" },
  { id: 4, name: "Air Filter",      price: 320,  originalPrice: 380,  discount: 15, unit: "piece", category: "spare", rating: 4.5, reviews: 712,  badge: "15% OFF",     image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80",  description: "High-flow air filtration for every engine type" },
  { id: 5, name: "Fuel Pump",       price: 2800, originalPrice: 3200, discount: 12, unit: "piece", category: "spare", rating: 4.9, reviews: 423,  badge: "Premium",     image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",  description: "Precision-engineered for consistent fuel delivery" },
  { id: 6, name: "Engine Oil 5W-30",price: 680,  originalPrice: 750,  discount: 9,  unit: "liter", category: "spare", rating: 4.7, reviews: 1105, badge: null,          image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80",  description: "Full synthetic oil for smooth engine operation" },
  { id: 7, name: "Spark Plug Set",  price: 390,  originalPrice: 440,  discount: 11, unit: "set",   category: "spare", rating: 4.6, reviews: 589,  badge: null,          image: "https://images.unsplash.com/photo-1609867884248-c1fd9be85e43?w=600&q=80",  description: "Iridium-tipped plugs for reliable ignition" },
  { id: 8, name: "Brake Pads",      price: 850,  originalPrice: 1000, discount: 15, unit: "set",   category: "spare", rating: 4.8, reviews: 798,  badge: "Hot Deal",    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=600&q=80",  description: "High-performance ceramic brake pads" },
];

const CATEGORIES = ["All", "Fuel", "Spare Parts"];
const SORTS      = ["Popular", "Price: Low to High", "Price: High to Low", "Rating"];

const Stars = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[1,2,3,4,5].map((s) => (
      <Star key={s} size={12} className={s <= Math.round(rating) ? "text-orange-400 fill-orange-400" : "text-zinc-700 fill-zinc-700"} />
    ))}
  </div>
);

const Products = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort]         = useState("Popular");

  const filtered = PRODUCTS
    .filter((p) => activeCategory === "All" || (activeCategory === "Fuel" ? p.category === "fuel" : p.category === "spare"))
    .sort((a, b) => {
      if (activeSort === "Price: Low to High")  return a.price - b.price;
      if (activeSort === "Price: High to Low")  return b.price - a.price;
      if (activeSort === "Rating")              return b.rating - a.rating;
      return b.reviews - a.reviews;
    });

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">

      {/* Header */}
      <div className="relative border-b border-white/[0.06] bg-zinc-900/50 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-14 py-14">
          <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase mb-3">Catalogue</p>
          <h1 className="text-5xl font-extrabold tracking-tight text-zinc-100 mb-3">All Products</h1>
          <p className="text-zinc-500 text-base max-w-md">Genuine fuel and certified spare parts — delivered in under 30 minutes.</p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-[68px] z-40 bg-zinc-950/90 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-14 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeCategory === cat ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25" : "bg-white/5 border border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:bg-white/10"}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <SlidersHorizontal size={14} className="text-zinc-500" />
            <div className="relative">
              <select
                value={activeSort} onChange={(e) => setActiveSort(e.target.value)}
                className="appearance-none bg-zinc-900 border border-white/[0.08] text-zinc-300 text-sm px-4 py-2 pr-8 rounded-xl focus:outline-none focus:border-orange-500/50 cursor-pointer"
              >
                {SORTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
            </div>
            <span className="text-zinc-600 text-sm">{filtered.length} items</span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <div
              key={p.id} onClick={() => navigate(`/product/${p.id}`)}
              className="group cursor-pointer bg-zinc-900 border border-white/[0.07] rounded-2xl overflow-hidden hover:border-orange-500/30 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden bg-zinc-800">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent" />
                {p.badge && <span className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">{p.badge}</span>}
                <div className="absolute top-3 right-3 w-8 h-8 bg-black/40 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  {p.category === "fuel" ? <Fuel size={14} className="text-orange-400" /> : <Settings size={14} className="text-orange-400" />}
                </div>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-semibold tracking-widest uppercase text-orange-500 mb-1">{p.category === "fuel" ? "Fuel" : "Spare Parts"}</p>
                <h3 className="text-base font-bold text-zinc-100 mb-1 leading-snug">{p.name}</h3>
                <p className="text-xs text-zinc-500 mb-3 leading-relaxed line-clamp-2">{p.description}</p>
                <div className="flex items-center gap-2 mb-4">
                  <Stars rating={p.rating} />
                  <span className="text-xs font-semibold text-zinc-300">{p.rating}</span>
                  <span className="text-xs text-zinc-600">({p.reviews.toLocaleString()})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xl font-extrabold tracking-tight text-zinc-100">₹{p.price}</span>
                      <span className="text-xs text-zinc-600 line-through">₹{p.originalPrice}</span>
                    </div>
                    <span className="text-[10px] text-zinc-500">per {p.unit}</span>
                  </div>
                  <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-500 group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-white transition-all duration-200">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;