import Link from "next/link";
import { Phone, MessageCircle, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function CtaSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-600 relative overflow-hidden">
      {/* Background decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />
      </div>

      <div className="container-custom relative z-10 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-amber-300 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">
          🎓 Ưu đãi đặc biệt tháng này
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5 leading-tight">
          Đăng Ký Ngay Hôm Nay
          <span className="block text-amber-300 mt-1">Giảm Đến 15% Học Phí!</span>
        </h2>

        <p className="text-lg text-blue-100 mb-10 max-w-xl mx-auto">
          Đừng bỏ lỡ cơ hội sở hữu bằng lái xe với chi phí ưu đãi.
          Hãy liên hệ với chúng tôi ngay để nhận tư vấn miễn phí.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/dang-ky"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-lg hover:shadow-amber-500/30 hover:scale-105"
          >
            Đăng ký miễn phí
            <ChevronRight size={18} />
          </Link>

          <a
            href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200 backdrop-blur-sm"
          >
            <Phone size={18} />
            Gọi: {SITE_CONFIG.phone}
          </a>

          <a
            href={SITE_CONFIG.zalo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-200"
          >
            <MessageCircle size={18} />
            Chat Zalo
          </a>
        </div>

        {/* Badges */}
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-blue-200 text-sm">
          {["✅ Miễn phí tư vấn", "✅ Không phát sinh phí", "✅ Thi lại miễn phí"].map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
