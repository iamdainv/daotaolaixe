import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, BookOpen, ArrowRight } from "lucide-react";
import { COURSES, SITE_CONFIG } from "@/lib/constants";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Các Khóa Học Lái Xe",
  description:
    "Đa dạng khóa học lái xe: Bằng B1, B2, C, A1. Chương trình chuẩn Bộ GTVT. Học phí hợp lý, tỷ lệ đậu 98%. Đăng ký ngay tại Đức Thịnh.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/khoa-hoc`,
  },
};

const COMPARISON = [
  { feature: "Thời gian đào tạo", b1: "3-4 tháng", b2: "4-5 tháng", c: "5-6 tháng", a1: "1-2 tháng" },
  { feature: "Số giờ học", b1: "420 giờ", b2: "560 giờ", c: "700 giờ", a1: "84 giờ" },
  { feature: "Lý thuyết", b1: "✅", b2: "✅", c: "✅", a1: "✅" },
  { feature: "Thực hành sa hình", b1: "✅", b2: "✅", c: "✅", a1: "✅" },
  { feature: "Thực hành đường", b1: "✅", b2: "✅", c: "✅", a1: "✅" },
  { feature: "Thi lại miễn phí", b1: "✅", b2: "✅", c: "✅", a1: "✅" },
  { feature: "Hỗ trợ nghề nghiệp", b1: "❌", b2: "✅", c: "✅", a1: "❌" },
];

export default function KhoaHocPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-800 to-blue-600 py-20">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
            Các Khóa Học Lái Xe
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Chương trình đào tạo đa dạng, chuẩn theo quy định Bộ GTVT.
            Phù hợp với mọi nhu cầu và lịch trình của bạn.
          </p>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {COURSES.map((course) => (
              <div key={course.id} className={`card overflow-hidden ${course.highlight ? "ring-2 ring-blue-600" : ""}`}>
                <div className={`p-8 ${course.highlight ? "bg-gradient-to-br from-blue-50 to-white" : "bg-white"}`}>
                  <div className="flex items-start justify-between mb-5">
                    <div>
                      <span className={`badge text-xs ${course.badgeColor} mb-3`}>
                        {course.badge}
                      </span>
                      <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                        <span>{course.icon}</span>
                        {course.title}
                      </h2>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500 mb-0.5">Học phí từ</div>
                      <div className="text-2xl font-extrabold text-blue-700">
                        {course.price}
                        <span className="text-sm font-normal text-gray-500">đ</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-5 leading-relaxed">{course.description}</p>

                  <div className="flex items-center gap-5 mb-5 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <Clock size={15} className="text-blue-500" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={15} className="text-blue-500" />
                      {course.hours}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {course.features.map((f) => (
                      <div key={f} className="flex items-start gap-2 text-sm text-gray-700">
                        <Check size={14} className="text-green-500 mt-0.5 shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <Link
                      href={`/khoa-hoc/bang-lai-${course.id}`}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                        course.highlight
                          ? "bg-blue-700 hover:bg-blue-800 text-white"
                          : "border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white"
                      }`}
                    >
                      Xem chi tiết
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      href="/dang-ky"
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm bg-amber-500 hover:bg-amber-600 text-white transition-all duration-200"
                    >
                      Đăng ký ngay
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">So Sánh Các Khóa Học</h2>
          </div>

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-blue-700 text-white">
                    <th className="text-left px-6 py-4 font-semibold">Tiêu chí</th>
                    <th className="px-6 py-4 font-semibold">Bằng A1</th>
                    <th className="px-6 py-4 font-semibold bg-blue-800">Bằng B1 ⭐</th>
                    <th className="px-6 py-4 font-semibold">Bằng B2</th>
                    <th className="px-6 py-4 font-semibold">Bằng C</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row, index) => (
                    <tr key={row.feature} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-6 py-3.5 font-medium text-gray-700">{row.feature}</td>
                      <td className="px-6 py-3.5 text-center text-gray-600">{row.a1}</td>
                      <td className="px-6 py-3.5 text-center text-gray-600 bg-blue-50">{row.b1}</td>
                      <td className="px-6 py-3.5 text-center text-gray-600">{row.b2}</td>
                      <td className="px-6 py-3.5 text-center text-gray-600">{row.c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
