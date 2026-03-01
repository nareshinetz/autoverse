import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, Fuel, Settings, ShoppingCart, Zap, ArrowLeft, Shield, Truck, RotateCcw, Check } from "lucide-react";

const PRODUCTS = [
  { id: 1, name: "Premium Petrol",  price: 105,  originalPrice: 110,  discount: 5,  unit: "liter", category: "fuel",  rating: 4.8, reviews: 2341, badge: "Best Seller", image: "https://images.unsplash.com/photo-1611016186353-9af58c69a533?w=800&q=85", description: "High-octane premium petrol engineered for maximum engine performance. Reduces knocking, improves fuel efficiency, and keeps injectors clean with every fill.", specs: ["Octane Rating: 97 RON","Sulphur Content: < 10 ppm","Density: 720–775 kg/m³","Flash Point: -43°C"] },
  { id: 2, name: "Diesel Pro",      price: 95,   originalPrice: 100,  discount: 5,  unit: "liter", category: "fuel",  rating: 4.7, reviews: 1870, badge: null,          image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=85", description: "Ultra-low sulphur diesel for all modern diesel engines. Formulated for consistent power output and reduced emissions.", specs: ["Cetane Number: 51+","Sulphur: < 10 ppm","Density: 820–845 kg/m³","CFPP: -10°C"] },
  { id: 3, name: "Oil Filter",      price: 450,  originalPrice: 500,  discount: 10, unit: "piece", category: "spare", rating: 4.6, reviews: 934,  badge: "10% OFF",     image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=85", description: "OEM-grade oil filter with multi-layer filtration media. Removes contaminants down to 15 microns for extended engine life.", specs: ["Filter Efficiency: 99.5%","Micron Rating: 15μm","Pressure Relief: 12 PSI","Compatibility: Universal"] },
  { id: 4, name: "Air Filter",      price: 320,  originalPrice: 380,  discount: 15, unit: "piece", category: "spare", rating: 4.5, reviews: 712,  badge: "15% OFF",     image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=85", description: "High-flow air filter with electrostatically charged cotton gauze. Increases airflow by 30% over stock paper filters.", specs: ["Filtration: 99.2%","Flow Rate: +30%","Washable & Reusable","Fits Most OEM Housings"] },
  { id: 5, name: "Fuel Pump",       price: 2800, originalPrice: 3200, discount: 12, unit: "piece", category: "spare", rating: 4.9, reviews: 423,  badge: "Premium",     image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85", description: "Precision-engineered electric fuel pump for consistent delivery pressure. OEM fit for most petrol and diesel vehicles.", specs: ["Flow Rate: 90 L/hr","Pressure: 3.5 Bar","Voltage: 12V DC","IP Rating: IP67"] },
  { id: 6, name: "Engine Oil 5W-30",price: 680,  originalPrice: 750,  discount: 9,  unit: "liter", category: "spare", rating: 4.7, reviews: 1105, badge: null,          image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=85", description: "Full synthetic 5W-30 engine oil with advanced additive package. Provides superior cold-start protection and thermal stability.", specs: ["Viscosity: 5W-30","API Rating: SN Plus","ACEA: A3/B4","Service Interval: 10,000 km"] },
  { id: 7, name: "Spark Plug Set",  price: 390,  originalPrice: 440,  discount: 11, unit: "set",   category: "spare", rating: 4.6, reviews: 589,  badge: null,          image: "https://images.unsplash.com/photo-1609867884248-c1fd9be85e43?w=800&q=85", description: "Iridium-tipped spark plugs for reliable ignition and reduced misfires. Set of 4 plugs with laser-welded tip for longevity.", specs: ["Tip Material: Iridium","Gap: 0.8 mm","Thread: M14 x 1.25","Heat Range: 6"] },
  { id: 8, name: "Brake Pads",      price: 850,  originalPrice: 1000, discount: 15, unit: "set",   category: "spare", rating: 4.8, reviews: 798,  badge: "Hot Deal",    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=800&q=85", description: "High-performance ceramic brake pads for smooth, fade-free stopping power. Low dust formula keeps wheels cleaner.", specs: ["Material: Ceramic","Friction: μ 0.42","Temperature: 600°C","Includes Shims"] },
];

const TRUST = [
  { icon: Truck,     label: "30-min Delivery" },
  { icon: Shield,    label: "Quality Assured" },
  { icon: RotateCcw, label: "Easy Returns" },
];

const Stars = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[1,2,3,4,5].map((s) => (
      <Star key={s} size={14} className={s <= Math.round(rating) ? "text-orange-400 fill-orange-400" : "text-zinc-700 fill-zinc-700"} />
    ))}
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-400 text-lg">Product not found.</div>
  );

  const savings = (product.originalPrice - product.price) * quantity;

  const addToCart = () => {
    const existing = JSON.parse(localStorage.getItem("cart") || "[]");
    const found = existing.find((i) => i.id === product.id);
    const updated = found
      ? existing.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i)
      : [...existing, { ...product, quantity }];
    localStorage.setItem("cart", JSON.stringify(updated));
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 pt-8 pb-2">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-200 transition-colors duration-200">
          <ArrowLeft size={16} /> Back to Products
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-10 grid grid-cols-1 md:grid-cols-2 gap-14">

        {/* Image */}
        <div>
          <div className="relative rounded-3xl overflow-hidden bg-zinc-900 border border-white/[0.07] aspect-square">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/50 via-transparent to-transparent pointer-events-none" />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">{product.badge}</span>
            )}
            <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full">
              {product.category === "fuel" ? <Fuel size={13} className="text-orange-400" /> : <Settings size={13} className="text-orange-400" />}
              <span className="text-xs font-semibold text-zinc-200">{product.category === "fuel" ? "Fuel" : "Spare Parts"}</span>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {TRUST.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 bg-zinc-900 border border-white/[0.07] rounded-2xl py-4 px-3 text-center">
                <div className="w-9 h-9 bg-orange-500/10 rounded-xl flex items-center justify-center">
                  <Icon size={16} className="text-orange-400" />
                </div>
                <span className="text-xs text-zinc-400 font-medium leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="text-xs font-semibold tracking-widest uppercase text-orange-500 mb-3">{product.category === "fuel" ? "Fuel" : "Spare Parts"}</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-100 leading-tight mb-4">{product.name}</h1>

          <div className="flex items-center gap-3 mb-6">
            <Stars rating={product.rating} />
            <span className="text-sm font-semibold text-zinc-200">{product.rating}</span>
            <span className="text-sm text-zinc-600">({product.reviews.toLocaleString()} reviews)</span>
          </div>

          {/* Price */}
          <div className="bg-zinc-900 border border-white/[0.07] rounded-2xl p-5 mb-6">
            <div className="flex items-baseline gap-3 mb-1">
              <span className="text-4xl font-extrabold tracking-tight">₹{product.price}</span>
              <span className="text-lg text-zinc-600 line-through">₹{product.originalPrice}</span>
              <span className="text-sm font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">{product.discount}% OFF</span>
            </div>
            <p className="text-xs text-zinc-500">per {product.unit}</p>
            {savings > 0 && <p className="text-sm text-green-400 font-medium mt-2">You save ₹{savings.toLocaleString()} on this order</p>}
          </div>

          <p className="text-zinc-400 text-sm leading-relaxed mb-6">{product.description}</p>

          {/* Specs */}
          {product.specs && (
            <div className="grid grid-cols-2 gap-2 mb-8">
              {product.specs.map((spec) => (
                <div key={spec} className="flex items-center gap-2 bg-zinc-900 border border-white/[0.06] rounded-xl px-3 py-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                  <span className="text-xs text-zinc-400">{spec}</span>
                </div>
              ))}
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-sm font-semibold text-zinc-400">Quantity</span>
            <div className="flex items-center gap-1 bg-zinc-900 border border-white/[0.08] rounded-xl overflow-hidden">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="w-10 h-10 text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-colors text-lg font-bold">−</button>
              <span className="w-10 text-center text-sm font-bold text-zinc-100">{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)} className="w-10 h-10 text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-colors text-lg font-bold">+</button>
            </div>
            <span className="text-sm text-zinc-600">Total: ₹{(product.price * quantity).toLocaleString()}</span>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">
            <button
              onClick={addToCart}
              className={`w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 border ${added ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-white/5 border-white/10 text-zinc-200 hover:bg-white/10 hover:border-white/20"}`}
            >
              {added ? <><Check size={17} /> Added to Cart</> : <><ShoppingCart size={17} /> Add to Cart</>}
            </button>
            <button
              onClick={() => { addToCart(); navigate("/checkout"); }}
              className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-px hover:shadow-xl hover:shadow-orange-500/30"
            >
              <Zap size={17} /> Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;