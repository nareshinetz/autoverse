import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook, ArrowUp, Mail, Phone, MapPin } from "lucide-react";

const LINKS = {
  "Get to Know Us":  [{ label: "About Us", to: "/about" }, { label: "Careers", to: "/careers" }, { label: "Press Releases", to: "/press" }],
  "Let Us Help You": [{ label: "Your Orders", to: "/orders" }, { label: "Returns", to: "/returns" }, { label: "Help Center", to: "/help" }],
  "Payment Options": [{ label: "FuelGo Card", to: "/card" }, { label: "EMI Plans", to: "/emi" }, { label: "Net Banking", to: "/banking" }],
};

const SOCIALS = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Twitter,   label: "Twitter",   href: "https://twitter.com" },
  { icon: Facebook,  label: "Facebook",  href: "https://facebook.com" },
];

const Footer = () => (
  <footer className="bg-zinc-900 border-t border-white/[0.06] text-zinc-400 mt-12">

    {/* Back to top */}
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="w-full flex items-center justify-center gap-2 py-3.5 bg-zinc-800 hover:bg-zinc-700/80 text-zinc-300 hover:text-zinc-100 text-sm font-medium transition-all duration-200 border-b border-white/[0.06] group"
    >
      <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform duration-200" />
      Back to top
    </button>

    {/* Main content */}
    <div className="max-w-7xl mx-auto px-6 lg:px-14 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

      {/* Brand */}
      <div className="lg:col-span-2">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-xl font-extrabold tracking-tight">
            <span className="text-orange-500">FUEL</span>
            <span className="text-zinc-100">GO</span>
          </span>
        </div>
        <p className="text-sm leading-relaxed text-zinc-500 max-w-xs mb-6">
          Premium petrol, diesel & genuine spare parts delivered to your doorstep in under 30 minutes across Chennai.
        </p>
        <div className="space-y-2.5 text-sm">
          <a href="mailto:support@fuelgo.in" className="flex items-center gap-2.5 text-zinc-500 hover:text-orange-400 transition-colors">
            <Mail size={14} className="text-orange-500/60" /> support@fuelgo.in
          </a>
          <a href="tel:+919876543210" className="flex items-center gap-2.5 text-zinc-500 hover:text-orange-400 transition-colors">
            <Phone size={14} className="text-orange-500/60" /> +91 98765 43210
          </a>
          <div className="flex items-start gap-2.5 text-zinc-500">
            <MapPin size={14} className="text-orange-500/60 flex-shrink-0 mt-0.5" />
            <span>Chennai, Tamil Nadu, India</span>
          </div>
        </div>
      </div>

      {/* Link columns */}
      {Object.entries(LINKS).map(([heading, items]) => (
        <div key={heading}>
          <h3 className="text-xs font-semibold tracking-widest uppercase text-zinc-300 mb-4">{heading}</h3>
          <ul className="space-y-2.5">
            {items.map(({ label, to }) => (
              <li key={label}>
                <Link to={to} className="text-sm text-zinc-500 hover:text-orange-400 transition-colors duration-200">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    {/* Bottom bar */}
    <div className="border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-zinc-600">© 2026 FuelGo. All rights reserved.</p>
        <div className="flex items-center gap-2">
          {SOCIALS.map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/[0.08] text-zinc-500 hover:text-orange-400 hover:border-orange-500/30 hover:bg-orange-500/5 transition-all duration-200">
              <Icon size={15} />
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4 text-xs text-zinc-600">
          <Link to="/privacy" className="hover:text-zinc-400 transition-colors">Privacy Policy</Link>
          <Link to="/terms"   className="hover:text-zinc-400 transition-colors">Terms of Use</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;