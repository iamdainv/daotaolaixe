import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Facebook, Youtube, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Liên Hệ",
  description:
    "Liên hệ Đào Tạo Lái Xe Đức Thịnh để được tư vấn miễn phí về các khóa học. Hotline: 0909 123 456. Địa chỉ: Quận 7, TP.HCM.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/lien-he`,
  },
};

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Hotline",
    primary: SITE_CONFIG.phone,
    secondary: SITE_CONFIG.phoneAlt,
    color: "text-green-600",
    bg: "bg-green-50",
    link: `tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Mail,
    label: "Email",
    primary: SITE_CONFIG.email,
    secondary: "Phản hồi trong 24h",
    color: "text-blue-600",
    bg: "bg-blue-50",
    link: `mailto:${SITE_CONFIG.email}`,
  },
  {
    icon: MapPin,
    label: "Địa chỉ",
    primary: SITE_CONFIG.address,
    secondary: "Xem trên bản đồ",
    color: "text-red-600",
    bg: "bg-red-50",
    link: SITE_CONFIG.mapUrl,
  },
  {
    icon: Clock,
    label: "Giờ làm việc",
    primary: SITE_CONFIG.workingHours,
    secondary: "Không nghỉ lễ",
    color: "text-amber-600",
    bg: "bg-amber-50",
    link: null,
  },
];

export default function LienHePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-800 to-blue-600 py-20">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
            Liên Hệ Với Chúng Tôi
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Hãy để chúng tôi giúp bạn lựa chọn khóa học phù hợp nhất.
            Tư vấn miễn phí, không ràng buộc.
          </p>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="py-14 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTACT_INFO.map(({ icon: Icon, label, primary, secondary, color, bg, link }) => (
              <div key={label} className="card p-6 text-center hover:shadow-lg transition-shadow">
                <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={24} className={color} />
                </div>
                <div className="text-sm text-gray-500 mb-1">{label}</div>
                {link ? (
                  <a
                    href={link}
                    target={link.startsWith("http") ? "_blank" : undefined}
                    rel={link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="font-bold text-gray-900 hover:text-blue-700 transition-colors text-sm block"
                  >
                    {primary}
                  </a>
                ) : (
                  <p className="font-bold text-gray-900 text-sm">{primary}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">{secondary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Gửi Tin Nhắn</h2>
              <p className="text-gray-600 mb-7">
                Điền thông tin và chúng tôi sẽ liên hệ lại trong vòng 30 phút.
              </p>
              <ContactForm />
            </div>

            {/* Map */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Tìm Chúng Tôi</h2>
              <p className="text-gray-600 mb-7">{SITE_CONFIG.address}</p>
              <div className="card overflow-hidden rounded-2xl" style={{ height: "380px" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4!2d106.7!3d10.73!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQzJzQ4LjAiTiAxMDbCsDQyJzAwLjAiRQ!5e0!3m2!1svi!2svn!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Bản đồ Đào Tạo Lái Xe Đức Thịnh"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social channels */}
      <section className="py-14 bg-white">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Kết Nối Với Chúng Tôi</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={SITE_CONFIG.fanpage}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-semibold transition-all hover:shadow-lg"
            >
              <Facebook size={20} />
              Facebook
            </a>
            <a
              href={SITE_CONFIG.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3.5 rounded-xl font-semibold transition-all hover:shadow-lg"
            >
              <MessageCircle size={20} />
              Zalo
            </a>
            <a
              href={SITE_CONFIG.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 rounded-xl font-semibold transition-all hover:shadow-lg"
            >
              <Youtube size={20} />
              YouTube
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
