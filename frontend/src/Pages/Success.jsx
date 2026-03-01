import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Truck, MapPin } from "lucide-react";


const Success = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const saved = localStorage.getItem("order");

  if (!saved) {
    setLoading(false); // <- important!
    return;
  }

  try {
    const parsed = JSON.parse(saved);

    if (parsed?.items && parsed?.location) {
      setOrder(parsed);
    }

    localStorage.removeItem("cart");
    localStorage.removeItem("order");
  } catch (err) {
    console.error("Invalid order data", err);
  }

  setLoading(false);
}, []);
  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-6 text-center px-6">
        <CheckCircle size={60} className="text-zinc-700" />
        <h2 className="text-3xl font-extrabold text-zinc-100">
          No recent order found
        </h2>
        <button
          onClick={() => navigate("/home")}
          className="px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  const totalItems = order.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-12 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="bg-zinc-900 border border-white/10 rounded-3xl p-10 text-center mb-10">
          <CheckCircle size={70} className="text-green-500 mx-auto mb-6" />

          <h1 className="text-4xl font-extrabold mb-3">
            Order Confirmed
          </h1>

          <p className="text-zinc-400">
            Order ID:
            <span className="text-orange-400 font-semibold ml-1">
              #{order.orderId}
            </span>
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          {/* Address */}
          <div className="card">
            <MapPin className="icon" size={24} />
            <h3>Delivery Address</h3>
            <p className="sub">{order.location.name}</p>
            <p className="sub">{order.location.address}</p>
          </div>

          {/* Summary */}
          <div className="card">
            <Truck className="icon" size={24} />
            <h3>Order Summary</h3>
            <p className="sub">{totalItems} items</p>
            <p className="price">₹{order.total.toLocaleString()}</p>
          </div>

          {/* Status */}
          <div className="card">
            <h3>Status</h3>
            <p className="text-green-400 font-semibold">Processing</p>
            <p className="sub mt-2">You’ll receive updates soon.</p>
          </div>

        </div>

        {/* Items */}
        <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8 mb-10">
          <h3 className="font-bold mb-6 text-lg">Items Ordered</h3>

          {order.items.map(item => (
            <div key={item.id} className="flex justify-between py-3 border-b border-white/10">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-zinc-500 text-sm">Qty: {item.quantity}</p>
              </div>
              <p className="text-orange-400 font-bold">
                ₹{(item.price * item.quantity).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate("/home")}
            className="px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold"
          >
            Continue Shopping
          </button>

          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 rounded-full bg-zinc-800 hover:bg-zinc-700"
          >
            Back to Login
          </button>
        </div>

      </div>
    </div>
  );
};

export default Success;