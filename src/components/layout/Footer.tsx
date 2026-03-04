import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Youtube } from "lucide-react";
import { SITE_CONFIG, NAV_LINKS, COURSES } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="container-custom py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold text-base shadow-lg">
                ĐT
              </div>
              <div>
                <div className="font-extrabold text-white text-lg leading-tight">Đức Thịnh</div>
                <div className="text-xs text-gray-400 leading-tight">Đào Tạo Lái Xe</div>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Trung tâm đào tạo lái xe uy tín hàng đầu TP.HCM với hơn 15 năm kinh nghiệm,
              tỷ lệ đậu bằng trên 98%.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.fanpage}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-blue-600 hover:bg-blue-500 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href={SITE_CONFIG.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-500 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
              <a
                href={SITE_CONFIG.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-blue-500 hover:bg-blue-400 flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Zalo"
              >
                Z
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-5">Liên kết nhanh</h3>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-amber-400 transition-colors flex items-center gap-2"
                  >
                    <span className="text-blue-500">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white font-bold text-base mb-5">Khóa học</h3>
            <ul className="flex flex-col gap-2.5">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <Link
                    href={`/khoa-hoc/bang-lai-${course.id}`}
                    className="text-sm text-gray-400 hover:text-amber-400 transition-colors flex items-center gap-2"
                  >
                    <span className="text-blue-500">›</span>
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-base mb-5">Liên hệ</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-amber-400 shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {SITE_CONFIG.phone}
                  </a>
                  <a href={`tel:${SITE_CONFIG.phoneAlt.replace(/\s/g, "")}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {SITE_CONFIG.phoneAlt}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-amber-400 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-amber-400 shrink-0" />
                <span className="text-sm text-gray-400">{SITE_CONFIG.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-gray-500 text-center sm:text-left">
            © {currentYear} {SITE_CONFIG.name}. Bảo lưu mọi quyền.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <Link href="/chinh-sach-bao-mat" className="hover:text-gray-300 transition-colors">
              Chính sách bảo mật
            </Link>
            <Link href="/dieu-khoan-dich-vu" className="hover:text-gray-300 transition-colors">
              Điều khoản dịch vụ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
