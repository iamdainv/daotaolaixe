import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-semibold uppercase tracking-widest mb-3">
            Học viên nói gì
          </span>
          <h2 className="section-title">
            Đánh Giá Từ Học Viên
          </h2>
          <p className="section-subtitle mx-auto">
            Hàng nghìn học viên đã tin tưởng và thành công cùng Đức Thịnh.
            Đây là những chia sẻ thật từ họ.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="card p-6 flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Quote icon */}
              <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                <Quote size={18} className="text-blue-600" />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-0.5">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                &ldquo;{item.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {item.avatar}
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">{item.name}</div>
                  <div className="text-xs text-gray-500">{item.role}</div>
                  <div className="text-xs text-blue-600 font-medium">{item.course}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-8 py-5 shadow-md border border-gray-100">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
            <div className="text-gray-700">
              <span className="font-bold text-gray-900 text-xl">4.9/5</span>
              <span className="text-sm ml-2 text-gray-500">từ hơn 2.000 đánh giá</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
