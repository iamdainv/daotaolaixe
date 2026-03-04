"use client";

import { useState, useEffect } from "react";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function FloatingActions() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-end gap-3">
      {/* Scroll to top */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 bg-gray-700 hover:bg-gray-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
          aria-label="Lên đầu trang"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {/* Zalo */}
      <a
        href={SITE_CONFIG.zalo}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-blue-500 hover:bg-blue-400 text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-200 hover:scale-110 font-bold text-sm"
        aria-label="Chat Zalo"
      >
        <MessageCircle size={20} />
      </a>

      {/* Phone */}
      <a
        href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
        className="w-14 h-14 bg-green-500 hover:bg-green-400 text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-200 animate-pulse hover:animate-none hover:scale-110"
        aria-label={`Gọi ${SITE_CONFIG.phone}`}
      >
        <Phone size={24} />
      </a>
    </div>
  );
}
