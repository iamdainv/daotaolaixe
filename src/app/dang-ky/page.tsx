import type { Metadata } from "next";
import { Check } from "lucide-react";
import { SITE_CONFIG, COURSES } from "@/lib/constants";
import RegisterForm from "@/components/ui/RegisterForm";

export const metadata: Metadata = {
  title: "Đăng Ký Học Lái Xe",
  description:
    "Đăng ký học lái xe tại Đức Thịnh ngay hôm nay. Nhận tư vấn miễn phí và ưu đãi đặc biệt. Đội ngũ tư vấn nhiệt tình 24/7.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/dang-ky`,
  },
};

const BENEFITS = [
  "Tư vấn miễn phí, không ràng buộc",
  "Được chọn lịch học linh hoạt",
  "Cam kết hoàn tiền nếu không hài lòng",
  "Thi lại miễn phí cho đến khi đậu",
  "Hỗ trợ làm hồ sơ trọn gói",
  "Ưu đãi cho nhóm đăng ký cùng lúc",
];

export default function DangKyPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-800 to-blue-600 py-20">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
            Đăng Ký Học Lái Xe
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto">
            Điền thông tin bên dưới để được tư vấn miễn phí và nhận ưu đãi
            đặc biệt từ Đức Thịnh.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Benefits */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Quyền Lợi Khi Đăng Ký
              </h2>
              <div className="flex flex-col gap-3 mb-8">
                {BENEFITS.map((b) => (
                  <div key={b} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                      <Check size={13} className="text-green-600" />
                    </div>
                    <span className="text-gray-700 text-sm">{b}</span>
                  </div>
                ))}
              </div>

              {/* Course quick select */}
              <div className="card p-5">
                <h3 className="font-bold text-gray-900 mb-4 text-sm">Các khóa học</h3>
                <div className="flex flex-col gap-2">
                  {COURSES.map((c) => (
                    <div key={c.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm text-gray-700 flex items-center gap-2">
                        <span>{c.icon}</span>
                        {c.title}
                      </span>
                      <span className="text-xs font-bold text-blue-700">
                        từ {c.price}đ
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <RegisterForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
