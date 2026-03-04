import type { Metadata } from "next";
import Link from "next/link";
import { Check, Phone } from "lucide-react";
import { COURSES, SITE_CONFIG } from "@/lib/constants";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Bảng Giá Học Lái Xe",
  description:
    "Bảng giá học lái xe Đức Thịnh cập nhật 2026. Học phí bằng B1 từ 6.5 triệu, B2 từ 7.5 triệu, C từ 9 triệu. Minh bạch, không phát sinh thêm chi phí.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/bang-gia`,
  },
};

const INCLUDED = [
  "Học phí lý thuyết toàn bộ",
  "Thực hành sa hình không giới hạn",
  "Thực hành đường trường đủ số giờ",
  "Tài liệu học tập & ứng dụng ôn thi",
  "Phí sát hạch lần đầu",
  "Ôn tập thi lại miễn phí (nếu trượt)",
  "Hỗ trợ làm hồ sơ đăng ký thi",
  "Tư vấn nghề nghiệp sau khi có bằng",
];

const PROMOTIONS = [
  { label: "Nhóm 2-3 người", discount: "Giảm 5%", color: "bg-blue-50 border-blue-200" },
  { label: "Nhóm 4-5 người", discount: "Giảm 10%", color: "bg-green-50 border-green-200" },
  { label: "Nhóm 6+ người", discount: "Giảm 15%", color: "bg-amber-50 border-amber-200" },
  { label: "Học viên học lại", discount: "Giảm 8%", color: "bg-purple-50 border-purple-200" },
];

export default function BangGiaPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-800 to-blue-600 py-20">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
            Bảng Giá Học Phí
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Học phí cạnh tranh, minh bạch. Không phát sinh thêm chi phí.
            Được đầu tư xứng đáng cho tương lai của bạn.
          </p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES.map((course) => (
              <div
                key={course.id}
                className={`card flex flex-col ${
                  course.highlight
                    ? "ring-2 ring-blue-600 shadow-xl relative"
                    : ""
                }`}
              >
                {course.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-700 text-white text-xs font-bold px-4 py-1 rounded-full shadow-md whitespace-nowrap">
                    ⭐ Phổ biến nhất
                  </div>
                )}

                <div className={`p-6 ${course.highlight ? "bg-gradient-to-b from-blue-50" : ""}`}>
                  <div className="text-3xl mb-3">{course.icon}</div>
                  <h2 className="text-lg font-bold text-gray-900 mb-1">{course.title}</h2>
                  <p className="text-xs text-gray-500 mb-5">{course.description}</p>

                  <div className="py-4 border-y border-gray-100 mb-5">
                    <div className="text-xs text-gray-500 mb-1">Học phí trọn gói từ</div>
                    <div className={`text-3xl font-extrabold ${course.highlight ? "text-blue-700" : "text-gray-900"}`}>
                      {course.price}
                      <span className="text-base font-normal text-gray-500 ml-1">đ</span>
                    </div>
                    <div className="text-xs text-green-600 font-medium mt-1">
                      ✓ Đã bao gồm phí sát hạch
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <Check size={14} className="text-blue-600 shrink-0" />
                      Thời gian: {course.duration}
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <Check size={14} className="text-blue-600 shrink-0" />
                      Tổng giờ học: {course.hours}
                    </li>
                    {course.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <Check size={14} className="text-green-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto p-6 pt-0">
                  <Link
                    href="/dang-ky"
                    className={`w-full flex items-center justify-center py-3 rounded-xl font-semibold text-sm transition-all ${
                      course.highlight
                        ? "bg-blue-700 hover:bg-blue-800 text-white"
                        : "bg-gray-100 hover:bg-blue-700 hover:text-white text-gray-800"
                    }`}
                  >
                    Đăng ký ngay
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-20 bg-blue-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title mb-4">Học Phí Bao Gồm Những Gì?</h2>
            <p className="text-gray-600 mb-10">
              Tất cả những gì bạn cần để có được bằng lái xe, không có chi phí ẩn.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INCLUDED.map((item) => (
                <div key={item} className="flex items-center gap-3 bg-white rounded-xl px-5 py-3.5 shadow-sm">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-white" />
                  </div>
                  <span className="text-sm text-gray-700 text-left">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Ưu Đãi Đặc Biệt</h2>
            <p className="section-subtitle mx-auto">
              Nhiều chương trình ưu đãi hấp dẫn dành cho học viên đăng ký nhóm.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-3xl mx-auto">
            {PROMOTIONS.map((promo) => (
              <div key={promo.label} className={`${promo.color} border-2 rounded-2xl p-5 text-center`}>
                <div className="text-2xl font-extrabold text-gray-900 mb-1">{promo.discount}</div>
                <div className="text-sm text-gray-600">{promo.label}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <p className="text-gray-600 mb-5">
              Liên hệ để biết thêm về các chương trình ưu đãi hiện hành
            </p>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
              className="btn-primary"
            >
              <Phone size={16} />
              Gọi ngay: {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
