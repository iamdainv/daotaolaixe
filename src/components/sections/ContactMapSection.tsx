import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function ContactMapSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-semibold uppercase tracking-widest mb-3">
            Vị trí
          </span>
          <h2 className="section-title">Tìm Chúng Tôi</h2>
          <p className="section-subtitle mx-auto">
            Ghé thăm trung tâm để được tư vấn trực tiếp và tham quan cơ sở vật chất.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Contact info */}
          <div className="flex flex-col gap-5">
            {[
              {
                icon: MapPin,
                label: "Địa chỉ",
                value: SITE_CONFIG.address,
                color: "text-red-500",
                bg: "bg-red-50",
                link: SITE_CONFIG.mapUrl,
              },
              {
                icon: Phone,
                label: "Điện thoại",
                value: `${SITE_CONFIG.phone}\n${SITE_CONFIG.phoneAlt}`,
                color: "text-green-500",
                bg: "bg-green-50",
                link: `tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`,
              },
              {
                icon: Mail,
                label: "Email",
                value: SITE_CONFIG.email,
                color: "text-blue-500",
                bg: "bg-blue-50",
                link: `mailto:${SITE_CONFIG.email}`,
              },
              {
                icon: Clock,
                label: "Giờ làm việc",
                value: SITE_CONFIG.workingHours,
                color: "text-amber-500",
                bg: "bg-amber-50",
                link: null,
              },
            ].map(({ icon: Icon, label, value, color, bg, link }) => (
              <div key={label} className="card p-5 flex items-start gap-4">
                <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center shrink-0`}>
                  <Icon size={18} className={color} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium mb-0.5">{label}</div>
                  {link ? (
                    <a
                      href={link}
                      target={link.startsWith("http") ? "_blank" : undefined}
                      rel={link.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm font-semibold text-gray-800 hover:text-blue-700 transition-colors whitespace-pre-line"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-gray-800 whitespace-pre-line">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className="lg:col-span-2 card overflow-hidden" style={{ height: "420px" }}>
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
    </section>
  );
}
