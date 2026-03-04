import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, BookOpen, ArrowRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Học Bằng Lái Xe Máy A1 TP.HCM - Nhanh Chóng, Giá Rẻ",
  description:
    "Khóa học bằng lái xe máy A1 tại Đức Thịnh TP.HCM. Thời gian 1-2 tháng, học phí chỉ từ 1.200.000đ. Nhanh chóng, tiện lợi. Đăng ký ngay hôm nay!",
  keywords: [
    "học bằng A1 TP.HCM",
    "bằng lái xe máy A1",
    "đào tạo bằng A1",
    "thi bằng lái xe máy",
    "học phí bằng A1",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/khoa-hoc/bang-lai-a1`,
  },
};

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Đào tạo bằng lái xe máy hạng A1",
  description: "Khóa học bằng lái xe máy A1 dành cho xe mô tô dưới 175cc",
  provider: { "@type": "Organization", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
  offers: { "@type": "Offer", price: "1200000", priceCurrency: "VND" },
  courseMode: "blended",
  duration: "P1M",
};

export default function BangLaiA1Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />

      <section className="bg-gradient-to-br from-blue-800 to-blue-600 py-20">
        <div className="container-custom text-white">
          <div className="flex items-center gap-2 text-blue-200 text-sm mb-5">
            <Link href="/" className="hover:text-white">Trang chủ</Link>
            <span>/</span>
            <Link href="/khoa-hoc" className="hover:text-white">Khóa học</Link>
            <span>/</span>
            <span>Bằng A1</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-5">
                ⚡ Nhanh nhất - 1-2 tháng
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-5">Bằng Lái Xe Máy A1</h1>
              <p className="text-xl text-blue-200 mb-7 leading-relaxed">
                Bằng lái xe mô tô dưới 175cc. Thủ tục đơn giản, học nhanh, chi phí thấp.
                Phù hợp cho học sinh, sinh viên và người đi làm.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  { icon: Clock, text: "1-2 tháng" },
                  { icon: BookOpen, text: "84 giờ học" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg text-sm">
                    <Icon size={14} className="text-amber-300" /><span>{text}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/dang-ky" className="btn-secondary">Đăng ký ngay <ArrowRight size={16} /></Link>
                <a href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg transition-all">
                  <Phone size={15} /> Tư vấn miễn phí
                </a>
              </div>
            </div>
            <div className="max-w-xs">
              <div className="card p-7 bg-white text-gray-900">
                <div className="text-center mb-5">
                  <div className="text-xs text-gray-500 mb-1">Học phí trọn gói</div>
                  <div className="text-4xl font-extrabold text-blue-700">1.200.000<span className="text-lg text-gray-500 font-normal">đ</span></div>
                  <div className="text-xs text-green-600 font-medium mt-1">✓ Rẻ nhất thị trường</div>
                </div>
                <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
                  {["Lý thuyết cơ bản", "Thực hành an toàn", "Thi lý thuyết online", "Hỗ trợ sát hạch"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <Check size={14} className="text-green-500 shrink-0" />{item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
