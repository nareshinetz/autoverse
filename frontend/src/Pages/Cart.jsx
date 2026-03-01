import {
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  ArrowLeft,
  Zap,
  Tag
} from "lucide-react";
import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [removing, setRemoving] = useState(null);

  /* ---------------- LOAD CART SAFE ---------------- */
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("cart") || "[]");
      setCart(Array.isArray(stored) ? stored : []);
    } catch {
      setCart([]);
    }
  }, []);

  /* ---------------- SAVE CART ---------------- */
  const saveCart = (updated) => {
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  /* ---------------- UPDATE QTY ---------------- */
  const updateQuantity = (id, delta) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    saveCart(updated);
  };

  /* ---------------- REMOVE ITEM ---------------- */
  const removeItem = (id) => {
    setRemoving(id);

    setTimeout(() => {
      const updated = cart.filter((item) => item.id !== id);
      saveCart(updated);
      setRemoving(null);
    }, 250);
  };

  /* ---------------- TOTAL CALCULATIONS ---------------- */
  const { subtotal, savings, delivery, total } = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const savings = cart.reduce(
      (sum, item) =>
        sum +
        ((item.originalPrice || item.price) - item.price) *
          item.quantity,
      0
    );

    const delivery = subtotal > 500 ? 0 : subtotal > 0 ? 49 : 0;
    const total = subtotal + delivery;

    return { subtotal, savings, delivery, total };
  }, [cart]);

  /* ---------------- EMPTY CART UI ---------------- */
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-6 text-center px-6">
        <div className="w-20 h-20 bg-zinc-900 border border-white/[0.07] rounded-3xl flex items-center justify-center">
          <ShoppingCart size={32} className="text-zinc-600" />
        </div>

        <h2 className="text-3xl font-extrabold text-zinc-100">
          Your cart is empty
        </h2>

        <p className="text-zinc-500 text-sm max-w-xs">
          Add products to start shopping
        </p>

        <button
          onClick={() => navigate("/products")}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all hover:shadow-lg hover:shadow-orange-500/30"
        >
          <ArrowLeft size={15} /> Browse Products
        </button>
      </div>
    );
  }

  /* ---------------- MAIN UI ---------------- */
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">

      {/* HEADER */}
      <div className="border-b border-white/[0.06] bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-14 py-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-200 mb-4"
          >
            <ArrowLeft size={15} /> Back
          </button>

          <h1 className="text-4xl font-extrabold">Shopping Cart</h1>
          <p className="text-zinc-500 text-sm mt-1">
            {cart.length} item{cart.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* BODY */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-10 grid lg:grid-cols-3 gap-8">

        {/* ITEMS */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className={`bg-zinc-900 border border-white/[0.07] rounded-2xl p-5 flex gap-5 transition ${
                removing === item.id
                  ? "opacity-0 scale-95"
                  : "opacity-100 scale-100"
              }`}
            >
              {/* IMAGE */}
              <div
                onClick={() => navigate(`/product/${item.id}`)}
                className="w-24 h-24 rounded-xl overflow-hidden bg-zinc-800 cursor-pointer"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* DETAILS */}
              <div className="flex-1">

                <div className="flex justify-between">
                  <div>
                    <p className="text-[10px] uppercase text-orange-500 font-semibold">
                      {item.category || "Product"}
                    </p>

                    <h3
                      onClick={() => navigate(`/product/${item.id}`)}
                      className="font-bold cursor-pointer hover:text-orange-400"
                    >
                      {item.name}
                    </h3>

                    <p className="text-xs text-zinc-500">
                      ₹{item.price} / {item.unit || "item"}
                    </p>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-zinc-600 hover:text-red-400"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* QTY + PRICE */}
                <div className="flex justify-between items-center mt-4">

                  {/* QTY */}
                  <div className="flex bg-zinc-800 rounded-xl overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-9 h-9 flex items-center justify-center"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="w-9 text-center font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-9 h-9 flex items-center justify-center"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* PRICE */}
                  <div className="text-right">
                    <p className="text-xl font-bold">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>

                    {item.originalPrice && item.originalPrice > item.price && (
                      <p className="text-xs text-green-400">
                        Save ₹
                        {(
                          (item.originalPrice - item.price) *
                          item.quantity
                        ).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={() => navigate("/products")}
            className="text-sm text-zinc-500 hover:text-zinc-200"
          >
            ← Continue Shopping
          </button>
        </div>

        {/* SUMMARY */}
        <div className="h-fit sticky top-24 space-y-4">

          {/* PROMO */}
          <div className="bg-zinc-900 border border-white/[0.07] rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Tag size={14} className="text-orange-400" />
              <span className="text-sm font-semibold">
                Promo Code
              </span>
            </div>

            <div className="flex gap-2">
              <input
                placeholder="Enter code"
                className="flex-1 bg-zinc-800 rounded-xl px-3 py-2 text-sm outline-none"
              />
              <button className="px-4 py-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-xl">
                Apply
              </button>
            </div>
          </div>

          {/* SUMMARY BOX */}
          <div className="bg-zinc-900 border border-white/[0.07] rounded-2xl p-6">

            <h2 className="font-bold mb-5">Order Summary</h2>

            <div className="space-y-3 text-sm mb-5">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>

              {savings > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Savings</span>
                  <span>- ₹{savings.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-zinc-400">
                <span>Delivery</span>
                <span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
              </div>
            </div>

            <div className="border-t border-white/[0.07] pt-4 mb-6 flex justify-between">
              <span className="font-bold">Total</span>
              <span className="text-2xl font-extrabold">
                ₹{total.toLocaleString()}
              </span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition hover:shadow-xl hover:shadow-orange-500/30"
            >
              <Zap size={16} />
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;