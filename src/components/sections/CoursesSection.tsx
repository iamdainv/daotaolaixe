import Link from "next/link";
import { Check, ArrowRight, Clock, BookOpen } from "lucide-react";
import { COURSES } from "@/lib/constants";

export default function CoursesSection() {
  return (
    <section id="khoa-hoc" className="py-20 bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-semibold uppercase tracking-widest mb-3">
            Các khóa học
          </span>
          <h2 className="section-title">
            Chương Trình Đào Tạo
          </h2>
          <p className="section-subtitle mx-auto">
            Đa dạng các hạng bằng lái, phù hợp với mọi nhu cầu. Chương trình được
            cập nhật theo quy định mới nhất của Bộ GTVT.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COURSES.map((course) => (
            <div
              key={course.id}
              className={`card group flex flex-col ${
                course.highlight
                  ? "ring-2 ring-blue-600 shadow-blue-100 shadow-xl relative"
                  : ""
              }`}
            >
              {course.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-700 text-white text-xs font-bold px-4 py-1 rounded-full shadow-md whitespace-nowrap">
                  ⭐ Được chọn nhiều nhất
                </div>
              )}

              <div className={`p-6 pb-4 ${course.highlight ? "bg-gradient-to-br from-blue-50 to-white" : ""}`}>
                {/* Badge */}
                <div className="flex justify-between items-start mb-4">
                  <span className={`badge text-xs ${course.badgeColor}`}>
                    {course.badge}
                  </span>
                  <span className="text-3xl">{course.icon}</span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{course.description}</p>

                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen size={12} />
                    {course.hours}
                  </span>
                </div>

                {/* Features */}
                <ul className="flex flex-col gap-2 mb-5">
                  {course.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check size={14} className="text-green-500 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto p-6 pt-0">
                {/* Price */}
                <div className="border-t border-gray-100 pt-4 mb-4">
                  <div className="text-xs text-gray-500 mb-0.5">Học phí từ</div>
                  <div className={`text-2xl font-extrabold ${course.highlight ? "text-blue-700" : "text-gray-900"}`}>
                    {course.price}
                    <span className="text-sm font-normal text-gray-500 ml-1">đ</span>
                  </div>
                </div>

                <Link
                  href={`/khoa-hoc/bang-lai-${course.id}`}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    course.highlight
                      ? "bg-blue-700 hover:bg-blue-800 text-white"
                      : "border-2 border-gray-200 hover:border-blue-600 hover:text-blue-700 text-gray-700"
                  }`}
                >
                  Xem chi tiết
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/khoa-hoc" className="btn-outline">
            Xem tất cả khóa học
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
