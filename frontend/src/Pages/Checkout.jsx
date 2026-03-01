import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, MapPin, CheckCircle, ShoppingCart } from "lucide-react";

/* ---------------- CONSTANTS ---------------- */

const DELIVERY_FEE = 49;
const TAX_RATE = 0.05;

const LOCATIONS = [
  {
    id: 1,
    name: "Anna Nagar",
    address: "5th Main Rd, Anna Nagar, Chennai 600040",
    time: "Ready in 20 mins",
  },
  {
    id: 2,
    name: "T. Nagar",
    address: "Usman Rd, T. Nagar, Chennai 600017",
    time: "Ready in 25 mins",
  },
  {
    id: 3,
    name: "Velachery",
    address: "Velachery Main Rd, Chennai 600042",
    time: "Ready in 30 mins",
  },
  {
    id: 4,
    name: "Guindy",
    address: "Anna Salai, Guindy, Chennai 600032",
    time: "Ready in 15 mins",
  },
];

/* ---------------- HELPERS ---------------- */

const formatCurrency = (value) =>
  `₹${value.toLocaleString("en-IN")}`;

const getCartFromStorage = () => {
  try {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

/* ---------------- COMPONENT ---------------- */

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);

  /* Load cart once */
  useEffect(() => {
  const storedCart = getCartFromStorage();
  setCart(storedCart);
}, []);

  /* Calculations (memoized) */
  const { subtotal, tax, total } = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal + (subtotal ? DELIVERY_FEE : 0) + tax;

    return { subtotal, tax, total };
  }, [cart]);

  /* Place order */
const handleConfirm = async () => {
  if (!selectedLocation) {
    alert("Select location");
    return;
  }

  if (!cart.length) {
    alert("Cart empty");
    return;
  }

  const user =
    JSON.parse(localStorage.getItem("user")) ||
    JSON.parse(sessionStorage.getItem("user"));

  if (!user?._id) {
    alert("Login required");
    navigate("/");
    return;
  }

  const order = {
    userId: user._id,
    items: cart,
    location: selectedLocation,
    total,
    createdAt: new Date()
  };

  try {
    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order)
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || "Order failed");

    /* save last order */
    localStorage.setItem("order", JSON.stringify(data));

    /* clear cart */
    localStorage.removeItem("cart");

    /* redirect */
    navigate("/success");

  } catch (err) {
    console.error(err);
    alert(err.message);
  }
};
  /* ---------------- EMPTY CART ---------------- */

  if (!cart.length) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50">
        <ShoppingCart size={60} className="text-gray-400 mb-6" />
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Your cart is empty
        </h2>
        <button
          onClick={() => navigate("/home")}
          className="bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  /* ---------------- UI ---------------- */

 return (
  <div className="min-h-screen bg-zinc-950 text-zinc-100">

    {/* Header */}
    <div className="border-b border-white/[0.06] bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-200 transition mb-4"
        >
          ← Back
        </button>

        <h1 className="text-4xl font-extrabold tracking-tight">
          Checkout
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          Select delivery location
        </p>
      </div>
    </div>

    {/* Layout */}
    <div className="max-w-7xl mx-auto px-6 lg:px-14 py-10 grid lg:grid-cols-3 gap-8">

      {/* LEFT — Locations */}
      <div className="lg:col-span-2">

        <div className="bg-zinc-900 border border-white/[0.07] rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <MapPin size={18}/> Delivery Location
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {LOCATIONS.map((loc) => {
              const active = selectedLocation?.id === loc.id;

              return (
                <button
                  key={loc.id}
                  onClick={() => setSelectedLocation(loc)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-200 ${
                    active
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-white/[0.08] hover:border-orange-500/40"
                  }`}
                >
                  <h3 className="font-bold text-zinc-100">
                    {loc.name}
                  </h3>

                  <p className="text-sm text-zinc-500 mt-1">
                    {loc.address}
                  </p>

                  <p className="text-xs text-green-400 mt-2">
                    {loc.time}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedLocation && (
            <div className="mt-6 p-4 rounded-xl border border-green-500/20 bg-green-500/10 flex gap-3">
              <CheckCircle className="text-green-400" />
              <div>
                <p className="font-semibold">
                  Delivering to {selectedLocation.name}
                </p>
                <p className="text-sm text-zinc-400">
                  {selectedLocation.address}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT — Summary */}
      <div className="h-fit sticky top-24">

        <div className="bg-zinc-900 border border-white/[0.07] rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
            <Truck size={18}/> Order Summary
          </h2>

          {/* Items */}
          <div className="space-y-4 max-h-64 overflow-y-auto pr-1 mb-5">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-zinc-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold">
                  ₹{(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          {/* Price */}
          <div className="space-y-2 text-sm mb-5">
            <div className="flex justify-between text-zinc-400">
              <span>Subtotal</span>
              <span className="text-zinc-200">
                ₹{subtotal.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between text-zinc-400">
              <span>Delivery</span>
              <span className={subtotal ? "text-zinc-200" : "text-green-400"}>
                ₹{subtotal ? DELIVERY_FEE : 0}
              </span>
            </div>

            <div className="flex justify-between text-zinc-400">
              <span>Tax</span>
              <span className="text-zinc-200">
                ₹{tax.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-white/[0.07] pt-4 flex justify-between items-center mb-6">
            <span className="font-bold">Total</span>
            <span className="text-2xl font-extrabold">
              ₹{total.toLocaleString()}
            </span>
          </div>

          {/* Button */}
          <button
            onClick={handleConfirm}
            disabled={!selectedLocation}
            className="w-full py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 disabled:bg-zinc-700 disabled:text-zinc-500 text-white font-semibold transition-all duration-200 hover:-translate-y-px hover:shadow-xl hover:shadow-orange-500/30"
          >
            Place Order
          </button>

          <p className="text-center text-[11px] text-zinc-600 mt-4">
            🚚 Delivered in under 30 minutes
          </p>
        </div>
      </div>

    </div>
  </div>
);
};

export default Checkout;