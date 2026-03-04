import Link from "next/link";
import { Phone, ChevronRight, Shield, Star, Users } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero min-h-[90vh] flex items-center">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-700/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-amber-300 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">
              <Star size={14} className="fill-amber-300" />
              <span>Trung tâm lái xe uy tín số 1 TP.HCM</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Học Lái Xe{" "}
              <span className="text-amber-400 block">Đức Thịnh</span>
              <span className="text-3xl sm:text-4xl font-bold text-blue-200 block mt-1">
                Uy Tín - Chuyên Nghiệp
              </span>
            </h1>

            <p className="text-lg text-blue-100 mb-8 leading-relaxed max-w-lg">
              Với hơn <strong className="text-amber-300">15 năm kinh nghiệm</strong>, chúng tôi
              đã đào tạo hơn <strong className="text-amber-300">50.000 học viên</strong> với
              tỷ lệ thi đậu lên đến <strong className="text-amber-300">98%</strong>.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              {[
                { icon: Shield, text: "Cam kết chất lượng" },
                { icon: Star, text: "Tỷ lệ đậu 98%" },
                { icon: Users, text: "50.000+ học viên" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-blue-200 text-sm">
                  <Icon size={16} className="text-amber-400" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/dang-ky"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-bold px-7 py-3.5 rounded-xl text-base transition-all duration-200 shadow-lg hover:shadow-amber-500/30 hover:scale-105"
              >
                Đăng ký học ngay
                <ChevronRight size={18} />
              </Link>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl text-base transition-all duration-200 backdrop-blur-sm"
              >
                <Phone size={16} />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          {/* Stats card */}
          <div className="flex justify-center lg:justify-end">
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              {[
                { value: "15+", label: "Năm kinh nghiệm", icon: "🏆", color: "bg-white/10" },
                { value: "98%", label: "Tỷ lệ thi đậu", icon: "✅", color: "bg-amber-500/20" },
                { value: "50K+", label: "Học viên tốt nghiệp", icon: "👨‍🎓", color: "bg-green-500/20" },
                { value: "50+", label: "Giáo viên giỏi", icon: "👨‍🏫", color: "bg-blue-400/20" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`${stat.color} backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-white hover:scale-105 transition-transform duration-200`}
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-extrabold text-amber-300">{stat.value}</div>
                  <div className="text-sm text-blue-200 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 0 960 40 720 30C480 20 240 0 0 20L0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
