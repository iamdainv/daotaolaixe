import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/constants";

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("vi-VN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <span className="inline-block text-blue-700 text-sm font-semibold uppercase tracking-widest mb-3">
              Tin tức & Kiến thức
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Bài Viết Mới Nhất
            </h2>
          </div>
          <Link
            href="/tin-tuc"
            className="text-blue-700 hover:text-blue-800 font-medium text-sm flex items-center gap-1.5 shrink-0 group"
          >
            Xem tất cả
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, index) => (
            <article
              key={post.id}
              className={`card group overflow-hidden ${index === 0 ? "md:row-span-1" : ""}`}
            >
              {/* Image placeholder */}
              <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30">
                  {index === 0 ? "🚗" : index === 1 ? "📋" : "🌧️"}
                </div>
                <div className="absolute top-3 left-3">
                  <span className="badge bg-blue-700 text-white text-xs">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {post.readTime} đọc
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors line-clamp-2 leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm text-gray-600 line-clamp-2 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <Link
                  href={`/tin-tuc/${post.slug}`}
                  className="text-blue-700 hover:text-blue-800 text-sm font-medium flex items-center gap-1.5 group/link"
                >
                  Đọc thêm
                  <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
