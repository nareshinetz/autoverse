import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Users, Package, Star, Truck, Fuel, Settings, ArrowRight, Zap, Shield, Clock } from "lucide-react";

const PRODUCTS = [
  { id: 1, name: "Premium Petrol", price: 105, originalPrice: 110, discount: 5,  unit: "liter", category: "fuel",  image: "https://images.unsplash.com/photo-1611016186353-9af58c69a533?w=600&q=80", description: "High-octane fuel for peak engine performance" },
  { id: 2, name: "Diesel Pro",     price: 95,  originalPrice: 100, discount: 5,  unit: "liter", category: "fuel",  image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&q=80", description: "Ultra-low sulphur diesel for all diesel engines" },
  { id: 3, name: "Oil Filter",     price: 450, originalPrice: 500, discount: 10, unit: "piece", category: "spare", image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80", description: "OEM-grade filtration for engine longevity" },
  { id: 4, name: "Air Filter",     price: 320, originalPrice: 380, discount: 15, unit: "piece", category: "spare", image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80", description: "High-flow air filtration for every engine type" },
  { id: 5, name: "Fuel Pump",      price: 2800,originalPrice: 3200,discount: 12, unit: "piece", category: "spare", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", description: "Precision-engineered for consistent fuel delivery" },
];

const STATS = [
  { icon: Users,   number: "50K+", label: "Happy Customers" },
  { icon: Package, number: "1M+",  label: "Orders Delivered" },
  { icon: Star,    number: "4.8",  label: "Average Rating" },
  { icon: Truck,   number: "24",   label: "Cities Served" },
];

const FEATURES = [
  { icon: Zap,    title: "30-Min Delivery",  desc: "Lightning-fast fuel delivered to your exact location" },
  { icon: Shield, title: "Quality Assured",  desc: "100% genuine fuel and certified spare parts" },
  { icon: Clock,  title: "24/7 Available",   desc: "Order any time — we operate round the clock" },
];

export default function Home() {
  const [cart, setCart] = useState([]);
  const [added, setAdded] = useState(null);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      const updated = existing
        ? prev.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { ...product, quantity: 1 }];
      localStorage.setItem("cart", JSON.stringify(updated));
      return updated;
    });
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1500);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        {/* grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold px-4 py-2 rounded-full mb-8 tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            Chennai's #1 Fuel Delivery App
          </div>

          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-none mb-6">
            Fuel at Your<br />
            <span className="text-orange-500">Doorstep.</span>
          </h1>

          <p className="text-zinc-400 text-lg max-w-md mx-auto mb-10 leading-relaxed">
            Premium petrol, diesel & genuine spare parts delivered in under 30 minutes — anywhere in Chennai.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-px hover:shadow-xl hover:shadow-orange-500/30">
              Order Now <ArrowRight size={16} />
            </Link>
            <Link to="/products" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-zinc-200 hover:bg-white/10 font-semibold text-sm transition-all duration-200">
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES BAR */}
      <div className="border-y border-white/[0.06] bg-zinc-900/50">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-4 px-10 py-9">
              <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon size={22} className="text-orange-500" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-100 mb-1">{title}</h4>
                <p className="text-xs text-zinc-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] rounded-3xl overflow-hidden">
          {STATS.map(({ icon: Icon, number, label }) => (
            <div key={label} className="bg-zinc-900 px-8 py-12 text-center">
              <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Icon size={24} className="text-orange-500" />
              </div>
              <p className="text-4xl font-extrabold tracking-tight text-zinc-100 mb-2">{number}</p>
              <p className="text-sm text-zinc-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* DEALS */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 pb-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-orange-500 mb-2">Limited Time</p>
            <h2 className="text-4xl font-extrabold tracking-tight text-zinc-100">Deal of the Day</h2>
          </div>
          <Link to="/products" className="flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-400 transition-colors">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="group bg-zinc-900 border border-white/[0.07] rounded-2xl overflow-hidden hover:border-orange-500/30 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 transition-all duration-300">
              <div className="relative h-52 overflow-hidden bg-zinc-800">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent" />
                <span className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                  {p.discount}% OFF
                </span>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-semibold tracking-widest uppercase text-orange-500 mb-1">{p.category === "fuel" ? "Fuel" : "Spare Parts"}</p>
                <h3 className="font-bold text-zinc-100 text-base mb-1">{p.name}</h3>
                <p className="text-xs text-zinc-500 mb-4">{p.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold tracking-tight text-zinc-100">₹{p.price}</span>
                      <span className="text-xs text-zinc-600 line-through">₹{p.originalPrice}</span>
                    </div>
                    <span className="text-[10px] text-zinc-500">per {p.unit}</span>
                  </div>
                  <button
                    onClick={() => addToCart(p)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 ${added === p.id ? "bg-green-500 border-green-500 text-white" : "bg-orange-500/10 border-orange-500/20 text-orange-500 hover:bg-orange-500 hover:border-orange-500 hover:text-white"}`}
                  >
                    {added === p.id ? "Added ✓" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <div className="bg-zinc-900/50 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-14 py-20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-orange-500 mb-2">Shop By</p>
              <h2 className="text-4xl font-extrabold tracking-tight text-zinc-100">Quick Categories</h2>
            </div>
            <Link to="/products" className="flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-400 transition-colors">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {PRODUCTS.map((p) => (
              <Link key={p.id} to={`/category/${p.category}`} className="group bg-zinc-900 border border-white/[0.07] rounded-2xl p-6 text-center hover:border-orange-500/30 hover:-translate-y-1 transition-all duration-200">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500/20 transition-colors">
                  {p.category === "fuel" ? <Fuel size={20} className="text-orange-500" /> : <Settings size={20} className="text-orange-500" />}
                </div>
                <h4 className="text-sm font-semibold text-zinc-200 mb-1">{p.name}</h4>
                <p className="text-xs text-orange-500 font-semibold">₹{p.price}/{p.unit}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* CTA BANNER */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-20">
        <div className="relative bg-orange-500/10 border border-orange-500/20 rounded-3xl px-10 py-16 text-center overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-100 mb-4">Never Run Out of Fuel Again</h2>
            <p className="text-zinc-400 text-base mb-10">Download the app and get ₹200 off your first order</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-px hover:shadow-xl hover:shadow-orange-500/30">
                Start Ordering <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/5 border border-white/10 text-zinc-200 hover:bg-white/10 font-semibold text-sm transition-all duration-200">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}