import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import { BLOG_POSTS, SITE_CONFIG } from "@/lib/constants";
import CtaSection from "@/components/sections/CtaSection";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Bài viết không tồn tại" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE_CONFIG.url}/tin-tuc/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      url: `${SITE_CONFIG.url}/tin-tuc/${post.slug}`,
      siteName: SITE_CONFIG.name,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

const ARTICLE_CONTENT: Record<string, string> = {
  "kinh-nghiem-hoc-lai-xe-o-to-cho-nguoi-moi": `
## 1. Chuẩn bị tâm lý vững chắc

Nhiều người mới học lái xe thường bị áp lực và lo lắng. Điều quan trọng nhất là **bình tĩnh và kiên nhẫn**. Lái xe là kỹ năng có thể học được, không đòi hỏi năng khiếu đặc biệt.

## 2. Học lý thuyết kỹ trước khi thực hành

Trước khi ngồi vào buồng lái, hãy đảm bảo bạn đã thuộc:
- Tất cả biển báo đường bộ
- Các quy tắc ưu tiên giao thông
- Tín hiệu đèn và các tình huống phổ biến

## 3. Thực hành đều đặn mỗi ngày

Tốt nhất nên học **ít nhất 2-3 buổi/tuần**. Thực hành đều đặn giúp hình thành phản xạ tốt hơn là học dồn.

## 4. Tập trung vào kỹ năng cơ bản

Đừng vội vào bài thi sa hình, hãy làm chắc các kỹ năng:
- Điều chỉnh gương chiếu hậu
- Kỹ thuật đánh tay lái
- Phối hợp chân ga, chân phanh, côn (số sàn)

## 5. Xử lý khi mắc sai lầm

Sai lầm là chuyện bình thường khi học. Thay vì bỏ cuộc, hãy:
- Hỏi giáo viên nguyên nhân
- Luyện tập lại nhiều lần
- Ghi chép các lỗi để tránh lặp lại

## 6. Chuẩn bị kỹ cho ngày thi

Trước ngày thi sát hạch:
- Ngủ đủ giấc
- Ăn uống bình thường
- Đến sớm làm quen với xe thi
- Đọc kỹ đề lý thuyết không vội vàng
  `,
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("vi-VN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const content = ARTICLE_CONTENT[slug] || post.excerpt;
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: SITE_CONFIG.name },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: { "@type": "ImageObject", url: `${SITE_CONFIG.url}/logo.png` },
    },
    url: `${SITE_CONFIG.url}/tin-tuc/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="bg-gray-50 min-h-screen">
        <div className="container-custom py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-blue-700">Trang chủ</Link>
            <span>/</span>
            <Link href="/tin-tuc" className="hover:text-blue-700">Tin tức</Link>
            <span>/</span>
            <span className="text-gray-800 line-clamp-1">{post.title}</span>
          </nav>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main content */}
            <article className="lg:col-span-2">
              <div className="card overflow-hidden">
                {/* Hero image */}
                <div className="h-64 bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center">
                  <div className="text-8xl opacity-30">🚗</div>
                </div>

                <div className="p-8">
                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="badge bg-blue-100 text-blue-700">{post.category}</span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} />{formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} />{post.readTime} đọc
                    </span>
                  </div>

                  <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
                    {post.title}
                  </h1>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed border-l-4 border-blue-500 pl-4">
                    {post.excerpt}
                  </p>

                  {/* Article content */}
                  <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed space-y-4">
                    {content.split("\n\n").map((block, i) => {
                      if (block.startsWith("## ")) {
                        return (
                          <h2 key={i} className="text-xl font-bold text-gray-900 mt-8 mb-3">
                            {block.replace("## ", "")}
                          </h2>
                        );
                      }
                      if (block.startsWith("- ")) {
                        return (
                          <ul key={i} className="list-disc list-inside space-y-1 text-gray-600">
                            {block.split("\n").filter(Boolean).map((item, j) => (
                              <li key={j}>{item.replace("- ", "")}</li>
                            ))}
                          </ul>
                        );
                      }
                      if (block.trim()) {
                        return (
                          <p key={i} className="text-gray-700 leading-relaxed"
                            dangerouslySetInnerHTML={{
                              __html: block.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
                            }}
                          />
                        );
                      }
                      return null;
                    })}
                  </div>

                  {/* Share */}
                  <div className="border-t border-gray-100 pt-6 mt-8 flex items-center justify-between">
                    <Link
                      href="/tin-tuc"
                      className="flex items-center gap-2 text-blue-700 hover:text-blue-800 font-medium text-sm"
                    >
                      <ArrowLeft size={15} /> Về danh sách bài viết
                    </Link>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm">
                      <Share2 size={15} /> Chia sẻ
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="flex flex-col gap-6">
              {/* CTA */}
              <div className="card p-6 bg-gradient-to-br from-blue-700 to-blue-600 text-white">
                <h3 className="font-bold text-lg mb-2">Bạn muốn học lái xe?</h3>
                <p className="text-blue-200 text-sm mb-4">Đăng ký ngay để nhận tư vấn miễn phí từ Đức Thịnh.</p>
                <Link href="/dang-ky" className="block text-center bg-amber-500 hover:bg-amber-400 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors">
                  Đăng ký học ngay
                </Link>
              </div>

              {/* Other posts */}
              <div className="card p-6">
                <h3 className="font-bold text-gray-900 mb-4">Bài viết liên quan</h3>
                <div className="flex flex-col gap-4">
                  {otherPosts.map((p) => (
                    <Link key={p.id} href={`/tin-tuc/${p.slug}`} className="group">
                      <div className="text-sm font-medium text-gray-800 group-hover:text-blue-700 transition-colors line-clamp-2 leading-snug">
                        {p.title}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">{formatDate(p.date)}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <CtaSection />
    </>
  );
}
