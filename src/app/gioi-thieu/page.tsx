import type { Metadata } from "next";
import { Shield, Award, Users, Car, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, STATS } from "@/lib/constants";
import CtaSection from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Giới Thiệu",
  description:
    "Tìm hiểu về Đào Tạo Lái Xe Đức Thịnh - 15 năm kinh nghiệm đào tạo lái xe uy tín tại TP.HCM. Sứ mệnh, giá trị cốt lõi và đội ngũ giáo viên chuyên nghiệp.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/gioi-thieu`,
  },
};

const VALUES = [
  {
    icon: Shield,
    title: "Uy tín",
    desc: "Chúng tôi luôn đặt uy tín lên hàng đầu trong mọi hoạt động.",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Award,
    title: "Chất lượng",
    desc: "Cam kết chuẩn mực giảng dạy cao, không ngừng cải tiến.",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Users,
    title: "Tận tâm",
    desc: "Đồng hành cùng học viên từ lúc đăng ký đến khi có bằng.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Car,
    title: "An toàn",
    desc: "An toàn là ưu tiên hàng đầu trong mọi buổi thực hành.",
    color: "text-red-600",
    bg: "bg-red-50",
  },
];

const MILESTONES = [
  { year: "2010", title: "Thành lập", desc: "Đức Thịnh được thành lập với đội ngũ 5 giáo viên và 10 xe thực hành." },
  { year: "2013", title: "Mở rộng", desc: "Mở thêm cơ sở mới, tăng lên 20 giáo viên và 30 xe thực hành." },
  { year: "2016", title: "Chứng nhận", desc: "Đạt chứng nhận trung tâm đào tạo lái xe chất lượng cao của Sở GTVT." },
  { year: "2019", title: "10 năm", desc: "Kỷ niệm 10 năm hoạt động với hơn 25.000 học viên tốt nghiệp." },
  { year: "2022", title: "Hiện đại hóa", desc: "Đầu tư đội xe mới 100%, ứng dụng công nghệ vào giảng dạy." },
  { year: "2025", title: "Hôm nay", desc: "Hơn 50.000 học viên, tỷ lệ đậu 98%, top đầu TP.HCM." },
];

export default function GioiThieuPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Giới thiệu Đào Tạo Lái Xe Đức Thịnh",
    url: `${SITE_CONFIG.url}/gioi-thieu`,
    description:
      "Trang giới thiệu về trung tâm đào tạo lái xe Đức Thịnh - uy tín, chuyên nghiệp tại TP.HCM",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-800 to-blue-600 py-20">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
            Giới Thiệu Đức Thịnh
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto leading-relaxed">
            Hơn 15 năm đồng hành cùng hàng vạn học viên trên con đường chinh phục
            bằng lái xe tại TP. Hồ Chí Minh.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-extrabold text-blue-700 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About content */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-700 text-sm font-semibold uppercase tracking-widest">Về chúng tôi</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-5">
                Đào Tạo Lái Xe Đức Thịnh - Uy Tín Hàng Đầu
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Trung tâm Đào Tạo Lái Xe Đức Thịnh được thành lập năm 2010 tại TP. Hồ Chí Minh.
                  Trải qua hơn 15 năm hoạt động, chúng tôi đã trở thành một trong những trung tâm
                  đào tạo lái xe uy tín và chất lượng hàng đầu khu vực.
                </p>
                <p>
                  Với đội ngũ hơn 50 giáo viên có kinh nghiệm, được đào tạo bài bản và có chứng chỉ
                  hành nghề, cùng đội xe thực hành hiện đại luôn được bảo dưỡng định kỳ, chúng tôi
                  cam kết mang lại trải nghiệm học tập tốt nhất cho học viên.
                </p>
                <p>
                  Đức Thịnh không chỉ dạy bạn cách lái xe, mà còn trang bị cho bạn đầy đủ kỹ năng
                  và kiến thức để trở thành người lái xe an toàn, tự tin và có trách nhiệm trên
                  đường phố.
                </p>
              </div>
            </div>

            {/* Image placeholder */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-blue-100 to-blue-50 h-80 flex items-center justify-center shadow-xl">
                <div className="text-center">
                  <div className="text-8xl mb-4">🏫</div>
                  <p className="text-blue-600 font-semibold text-lg">Trung tâm Đức Thịnh</p>
                  <p className="text-blue-400 text-sm">Cơ sở hiện đại, chuyên nghiệp</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-blue-700 text-white rounded-2xl p-5 shadow-xl">
                <div className="text-3xl font-extrabold">15+</div>
                <div className="text-sm text-blue-200">năm kinh nghiệm</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="section-title">Giá Trị Cốt Lõi</h2>
            <p className="section-subtitle mx-auto">
              Những giá trị này định hướng mọi hành động và quyết định của chúng tôi.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="card p-6 text-center hover:-translate-y-1 transition-transform duration-300">
                <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={26} className={color} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="section-title">Hành Trình Phát Triển</h2>
            <p className="section-subtitle mx-auto">
              Từ những bước đầu khiêm tốn đến vị thế hàng đầu trong ngành.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-blue-200 hidden md:block" />

            <div className="flex flex-col gap-10">
              {MILESTONES.map((item, index) => (
                <div
                  key={item.year}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="card p-5 inline-block">
                      <div className="text-xs text-blue-600 font-bold mb-1">{item.year}</div>
                      <div className="font-bold text-gray-900 mb-1">{item.title}</div>
                      <div className="text-sm text-gray-600">{item.desc}</div>
                    </div>
                  </div>

                  <div className="relative z-10 hidden md:flex">
                    <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md">
                      {item.year.slice(2)}
                    </div>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact info */}
      <section className="py-14 bg-blue-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
              className="card p-6 hover:shadow-lg transition-shadow group"
            >
              <Phone size={28} className="text-blue-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="font-bold text-gray-900 mb-1">Gọi điện</div>
              <div className="text-blue-700 font-semibold">{SITE_CONFIG.phone}</div>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="card p-6 hover:shadow-lg transition-shadow group"
            >
              <MapPin size={28} className="text-green-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="font-bold text-gray-900 mb-1">Địa chỉ</div>
              <div className="text-gray-600 text-sm">{SITE_CONFIG.address}</div>
            </a>
            <div className="card p-6">
              <div className="text-3xl mb-3">⏰</div>
              <div className="font-bold text-gray-900 mb-1">Giờ làm việc</div>
              <div className="text-gray-600 text-sm">{SITE_CONFIG.workingHours}</div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
