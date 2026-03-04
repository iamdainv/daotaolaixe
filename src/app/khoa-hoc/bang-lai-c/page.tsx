import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, BookOpen, Users, Star, ArrowRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Học Lái Xe Bằng C TP.HCM - Đào Tạo Lái Xe Tải Đức Thịnh",
  description:
    "Khóa học lái xe hạng C tại Đức Thịnh TP.HCM. Dành cho xe tải trên 3.5 tấn. Thời gian 5-6 tháng, học phí từ 9.000.000đ. Cơ hội việc làm cao. Đăng ký ngay!",
  keywords: [
    "học lái xe hạng C TP.HCM",
    "bằng lái xe tải",
    "đào tạo bằng C",
    "lái xe tải hạng C",
    "chi phí học bằng C",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/khoa-hoc/bang-lai-c`,
  },
};

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Đào tạo bằng lái xe hạng C",
  description: "Khóa học lái xe hạng C dành cho xe tải trọng trên 3.5 tấn",
  provider: { "@type": "Organization", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
  offers: { "@type": "Offer", price: "9000000", priceCurrency: "VND" },
  courseMode: "blended",
  duration: "P5M",
};

export default function BangLaiCPage() {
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
            <span>Bằng C</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-5">
                🚛 Nhiều cơ hội việc làm
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-5">Bằng Lái Xe Hạng C</h1>
              <p className="text-xl text-blue-200 mb-7 leading-relaxed">
                Dành cho xe tải có tổng tải trọng trên 3.5 tấn. Cơ hội việc làm rộng mở
                trong ngành logistics và vận tải hàng hóa.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  { icon: Clock, text: "5-6 tháng" },
                  { icon: BookOpen, text: "700 giờ học" },
                  { icon: Users, text: "Lớp nhỏ, chuyên sâu" },
                  { icon: Star, text: "Hỗ trợ tìm việc" },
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
                  <div className="text-4xl font-extrabold text-blue-700">9.000.000<span className="text-lg text-gray-500 font-normal">đ</span></div>
                  <div className="text-xs text-green-600 font-medium mt-1">✓ Bao gồm phí sát hạch lần đầu</div>
                </div>
                <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
                  {["Kỹ thuật lái xe tải", "An toàn vận chuyển hàng", "Thực hành thực tế", "Hỗ trợ tìm việc làm"].map((item) => (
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

      <section className="py-16 bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="section-title mb-6">Tại Sao Nên Học Bằng C?</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: "💰", title: "Thu nhập cao", desc: "Tài xế xe tải có mức thu nhập 15-25 triệu/tháng" },
              { icon: "📈", title: "Nhu cầu cao", desc: "Ngành logistics Việt Nam tăng trưởng 15-20%/năm" },
              { icon: "🌏", title: "Việc làm ổn định", desc: "Hàng nghìn vị trí tuyển dụng tài xế xe tải mỗi tháng" },
            ].map((item) => (
              <div key={item.title} className="card p-6 text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="font-bold text-gray-900 mb-2">{item.title}</div>
                <div className="text-sm text-gray-600">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
