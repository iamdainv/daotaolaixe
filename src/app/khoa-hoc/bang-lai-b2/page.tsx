import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, BookOpen, Users, Star, ArrowRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Học Lái Xe Bằng B2 TP.HCM - Đào Tạo Lái Xe Đức Thịnh",
  description:
    "Khóa học lái xe hạng B2 tại Đức Thịnh TP.HCM. Dành cho xe ô tô kinh doanh vận tải. Thời gian 4-5 tháng, học phí từ 7.500.000đ. Giáo viên kinh nghiệm, tỷ lệ đậu 98%.",
  keywords: [
    "học lái xe B2 TP.HCM",
    "bằng lái xe hạng B2",
    "đào tạo lái xe B2",
    "lớp học lái xe B2",
    "chi phí học bằng B2",
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/khoa-hoc/bang-lai-b2`,
  },
};

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Đào tạo bằng lái xe hạng B2",
  description:
    "Khóa học lái xe hạng B2 dành cho xe ô tô dưới 9 chỗ có kinh doanh vận tải, taxi, grab",
  provider: {
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  },
  offers: { "@type": "Offer", price: "7500000", priceCurrency: "VND" },
  courseMode: "blended",
  duration: "P4M",
};

const CURRICULUM = [
  {
    phase: "Giai đoạn 1",
    title: "Lý thuyết nâng cao (1 tháng)",
    items: [
      "Luật giao thông nâng cao cho vận tải",
      "Quy định về kinh doanh vận tải",
      "Kỹ thuật lái xe tiết kiệm nhiên liệu",
      "Nghiệp vụ vận tải hành khách",
    ],
  },
  {
    phase: "Giai đoạn 2",
    title: "Thực hành sa hình (1.5 tháng)",
    items: [
      "5 bài thi sa hình theo chuẩn B2",
      "Thực hành đỗ xe các tình huống",
      "Lái xe số sàn và số tự động",
      "Xử lý tình huống khẩn cấp",
    ],
  },
  {
    phase: "Giai đoạn 3",
    title: "Thực hành đường trường (1.5 tháng)",
    items: [
      "Lái xe trong đô thị đông đúc",
      "Lái xe đường quốc lộ, cao tốc",
      "Chở khách & xử lý sự cố",
      "Chuẩn bị sát hạch chuyên sâu",
    ],
  },
];

export default function BangLaiB2Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />

      <section className="bg-gradient-to-br from-blue-800 to-blue-600 py-20">
        <div className="container-custom text-white">
          <div className="flex items-center gap-2 text-blue-200 text-sm mb-5">
            <Link href="/" className="hover:text-white">Trang chủ</Link>
            <span>/</span>
            <Link href="/khoa-hoc" className="hover:text-white">Khóa học</Link>
            <span>/</span>
            <span className="text-white">Bằng B2</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-5">
                💼 Dành cho vận tải chuyên nghiệp
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-5 leading-tight">
                Bằng Lái Xe Hạng B2
              </h1>
              <p className="text-xl text-blue-200 mb-7 leading-relaxed">
                Dành cho xe ô tô dưới 9 chỗ có kinh doanh vận tải (taxi, grab, xe hợp đồng).
                Mở rộng cơ hội nghề nghiệp.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  { icon: Clock, text: "4-5 tháng" },
                  { icon: BookOpen, text: "560 giờ học" },
                  { icon: Users, text: "Khai giảng hàng tuần" },
                  { icon: Star, text: "Tỷ lệ đậu 98%" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg text-sm">
                    <Icon size={14} className="text-amber-300" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/dang-ky" className="btn-secondary">
                  Đăng ký ngay <ArrowRight size={16} />
                </Link>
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
                  <div className="text-4xl font-extrabold text-blue-700">
                    7.500.000<span className="text-lg text-gray-500 font-normal">đ</span>
                  </div>
                  <div className="text-xs text-green-600 font-medium mt-1">✓ Bao gồm phí sát hạch lần đầu</div>
                </div>
                <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
                  {["Lý thuyết nâng cao", "Thực hành chuyên sâu", "Thi lại miễn phí", "Hỗ trợ nghề nghiệp"].map((item) => (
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

      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="section-title text-center mb-12">Chương Trình Học</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {CURRICULUM.map((phase, index) => (
              <div key={phase.phase} className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center text-sm font-bold">{index + 1}</div>
                  <div>
                    <div className="text-xs text-blue-600 font-medium">{phase.phase}</div>
                    <div className="font-bold text-gray-900">{phase.title}</div>
                  </div>
                </div>
                <ul className="flex flex-col gap-2">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check size={13} className="text-green-500 mt-0.5 shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
