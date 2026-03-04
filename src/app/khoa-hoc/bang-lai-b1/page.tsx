import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, BookOpen, Users, Star, ArrowRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Đào Tạo Bằng Lái Xe Hạng B1 - Học Phí Từ 6.5 Triệu",
  description:
    "Khóa học lái xe hạng B1 tại Đức Thịnh. Thời gian 3-4 tháng. Học phí từ 6.500.000đ. Tỷ lệ đậu 98%. Xe mới, giáo viên kinh nghiệm. Đăng ký ngay!",
  alternates: {
    canonical: `${SITE_CONFIG.url}/khoa-hoc/bang-lai-b1`,
  },
};

const CURRICULUM = [
  {
    phase: "Giai đoạn 1",
    title: "Lý thuyết (1 tháng)",
    items: [
      "Luật giao thông đường bộ",
      "Biển báo và ký hiệu đường bộ",
      "Cấu tạo động cơ xe ô tô cơ bản",
      "Phòng tránh và xử lý tai nạn",
      "Ôn tập và thi thử lý thuyết",
    ],
  },
  {
    phase: "Giai đoạn 2",
    title: "Thực hành sa hình (1.5 tháng)",
    items: [
      "Kỹ thuật lái xe cơ bản",
      "Bài thi số 1: Đường truyền hẹp",
      "Bài thi số 2: Góc cua vuông",
      "Bài thi số 3: Lên/xuống dốc",
      "Bài thi số 4: Ghép xe ngang/dọc",
    ],
  },
  {
    phase: "Giai đoạn 3",
    title: "Thực hành đường trường (1.5 tháng)",
    items: [
      "Lái xe trong phố đông người",
      "Lái xe đường cao tốc, quốc lộ",
      "Xử lý tình huống phức tạp",
      "Lái xe ban đêm",
      "Chuẩn bị thi sát hạch",
    ],
  },
];

const REQUIREMENTS = [
  "Tuổi từ 18 trở lên",
  "Có giấy CMND/CCCD hợp lệ",
  "Đủ điều kiện sức khỏe theo quy định",
  "Không có tiền án về tội vi phạm giao thông",
];

const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Đào tạo bằng lái xe hạng B1",
  description:
    "Khóa học lái xe hạng B1 dành cho xe ô tô dưới 9 chỗ không kinh doanh vận tải",
  provider: {
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
  },
  offers: {
    "@type": "Offer",
    price: "6500000",
    priceCurrency: "VND",
  },
  courseMode: "blended",
  duration: "P3M",
};

export default function BangLaiB1Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-800 to-blue-600 py-20">
        <div className="container-custom text-white">
          <div className="flex items-center gap-2 text-blue-200 text-sm mb-5">
            <Link href="/" className="hover:text-white">Trang chủ</Link>
            <span>/</span>
            <Link href="/khoa-hoc" className="hover:text-white">Khóa học</Link>
            <span>/</span>
            <span className="text-white">Bằng B1</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full mb-5">
                ⭐ Phổ biến nhất
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-5 leading-tight">
                Bằng Lái Xe Hạng B1
              </h1>
              <p className="text-xl text-blue-200 mb-7 leading-relaxed">
                Dành cho xe ô tô dưới 9 chỗ, không kinh doanh vận tải.
                Phù hợp cho cá nhân và gia đình.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                {[
                  { icon: Clock, text: "3-4 tháng" },
                  { icon: BookOpen, text: "420 giờ học" },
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
                  Đăng ký ngay
                  <ArrowRight size={16} />
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg transition-all"
                >
                  <Phone size={15} />
                  Tư vấn miễn phí
                </a>
              </div>
            </div>

            {/* Price card */}
            <div className="max-w-xs">
              <div className="card p-7 bg-white text-gray-900">
                <div className="text-center mb-5">
                  <div className="text-xs text-gray-500 mb-1">Học phí trọn gói</div>
                  <div className="text-4xl font-extrabold text-blue-700">
                    6.500.000
                    <span className="text-lg text-gray-500 font-normal">đ</span>
                  </div>
                  <div className="text-xs text-green-600 font-medium mt-1">
                    ✓ Bao gồm phí sát hạch lần đầu
                  </div>
                </div>
                <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
                  {[
                    "Lý thuyết trọn gói",
                    "Thực hành không giới hạn",
                    "Thi lại miễn phí",
                    "Hỗ trợ làm hồ sơ",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm">
                      <Check size={14} className="text-green-500 shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="section-title text-center mb-12">Chương Trình Học</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {CURRICULUM.map((phase, index) => (
              <div key={phase.phase} className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-xs text-blue-600 font-medium">{phase.phase}</div>
                    <div className="font-bold text-gray-900">{phase.title}</div>
                  </div>
                </div>
                <ul className="flex flex-col gap-2">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check size={13} className="text-green-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="section-title mb-8">Điều Kiện Đăng Ký</h2>
            <div className="grid grid-cols-2 gap-3">
              {REQUIREMENTS.map((req) => (
                <div key={req} className="flex items-center gap-3 bg-white rounded-xl px-5 py-3.5 shadow-sm">
                  <Check size={15} className="text-blue-600 shrink-0" />
                  <span className="text-sm text-gray-700 text-left">{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
