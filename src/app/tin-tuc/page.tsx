import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { BLOG_POSTS, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tin Tức & Kiến Thức Lái Xe",
  description:
    "Cập nhật tin tức, kinh nghiệm học lái xe, quy trình sát hạch và các kỹ năng lái xe an toàn từ Đào Tạo Lái Xe Đức Thịnh.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/tin-tuc`,
  },
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("vi-VN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const ALL_POSTS = [
  ...BLOG_POSTS,
  {
    id: 4,
    slug: "loi-khuyen-truoc-khi-thi-sat-hach-bang-lai",
    title: "10 lời khuyên quan trọng trước khi thi sát hạch bằng lái xe",
    excerpt: "Những bí quyết và lời khuyên thiết thực giúp bạn chuẩn bị tốt nhất cho kỳ thi sát hạch.",
    category: "Kinh nghiệm",
    date: "2026-01-20",
    readTime: "8 phút",
    image: "/blog/loi-khuyen-thi.jpg",
    featured: false,
  },
  {
    id: 5,
    slug: "phan-biet-cac-hang-bang-lai-xe",
    title: "Phân biệt các hạng bằng lái xe A, B, C - Nên chọn hạng nào?",
    excerpt: "Hướng dẫn chi tiết về sự khác biệt giữa các hạng bằng lái xe và cách chọn khóa học phù hợp.",
    category: "Thông tin",
    date: "2026-01-15",
    readTime: "5 phút",
    image: "/blog/phan-biet-hang.jpg",
    featured: false,
  },
  {
    id: 6,
    slug: "ky-nang-do-xe-song-song",
    title: "Kỹ năng đỗ xe song song dành cho người mới",
    excerpt: "Hướng dẫn từng bước kỹ thuật đỗ xe song song giúp bạn tự tin thực hiện trong mọi tình huống.",
    category: "Kỹ năng",
    date: "2026-01-08",
    readTime: "6 phút",
    image: "/blog/do-xe.jpg",
    featured: false,
  },
];

const CATEGORIES = ["Tất cả", "Kinh nghiệm", "Kỹ năng", "Thủ tục", "Thông tin"];
const EMOJIS: Record<string, string> = {
  "Kinh nghiệm": "💡",
  "Kỹ năng": "🚗",
  "Thủ tục": "📋",
  "Thông tin": "📰",
};

export default function TinTucPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-800 to-blue-600 py-20">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
            Tin Tức & Kiến Thức
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Cập nhật kiến thức lái xe, kinh nghiệm học tập và thông tin hữu ích
            từ đội ngũ chuyên gia Đức Thịnh.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="container-custom">
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  cat === "Tất cả"
                    ? "bg-blue-700 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_POSTS.map((post, index) => (
              <article key={post.id} className="card group overflow-hidden flex flex-col">
                {/* Image */}
                <div className="h-52 bg-gradient-to-br from-blue-100 to-indigo-100 relative overflow-hidden flex-shrink-0">
                  <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-25">
                    {EMOJIS[post.category] || "📰"}
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="badge bg-blue-700 text-white text-xs">{post.category}</span>
                  </div>
                  {index === 0 && (
                    <div className="absolute top-3 right-3">
                      <span className="badge bg-amber-500 text-white text-xs">Nổi bật</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} />
                      {formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {post.readTime} đọc
                    </span>
                  </div>

                  <h2 className="font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 flex-1 mb-4">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/tin-tuc/${post.slug}`}
                    className="text-blue-700 hover:text-blue-800 text-sm font-semibold flex items-center gap-1.5 group/link mt-auto"
                  >
                    Đọc bài viết
                    <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 mt-12">
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                  page === 1
                    ? "bg-blue-700 text-white"
                    : "bg-white text-gray-700 hover:bg-blue-50 border border-gray-200"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
