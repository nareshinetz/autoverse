import React, { useState, useEffect } from "react";
import { ShoppingCart, User } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home",        to: "/home" },
  { label: "Products",    to: "/products" },
  { label: "Vehicle Help", to: "/vehiclehelp" },
  { label: "About",       to: "/about" },
];

const Navbar = () => {
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled]   = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();

  const updateCartCount = () => {
    try {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
    } catch { setCartCount(0); }
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, []);

  useEffect(() => { 
    updateCartCount(); 
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-zinc-950/90 backdrop-blur-xl border-b border-white/[0.07] shadow-2xl shadow-black/40" : "bg-zinc-950/60 backdrop-blur-md border-b border-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-14 h-[68px] flex items-center justify-between">

          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-orange-500">FUEL</span>
              <span className="text-zinc-100">GO</span>
            </span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, to }) => {
              const isActive = location.pathname === to;
              return (
                <Link key={to} to={to}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive ? "text-zinc-100 bg-orange-500/10" : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06]"}`}
                >
                  {label}
                  {isActive && <span className="absolute bottom-[5px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-orange-500" />}
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Link to="/cart" title="Cart" className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:bg-white/10 hover:border-white/[0.15] hover:-translate-y-px transition-all duration-200">
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-orange-500 border-2 border-zinc-950 text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

          <button
  onClick={() => {
    const user = localStorage.getItem("user");
    navigate(user ? "/profile" : "/login");
  }}
  title="Profile"
  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:bg-white/10 hover:border-white/[0.15] hover:-translate-y-px transition-all duration-200"
>
  <User size={18} />
</button>
            <Link to="/products" className="hidden md:flex items-center gap-2 ml-2 px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-orange-500/30">
              Order Now
            </Link>
          </div>
        </div>
      </nav>
      <div className="h-[68px]" />
    </>
  );
};

export default Navbar;