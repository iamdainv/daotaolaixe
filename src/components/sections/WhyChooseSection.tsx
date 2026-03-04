import { Shield, Trophy, Users, Car, Clock, GraduationCap } from "lucide-react";

const FEATURES = [
  {
    icon: Trophy,
    title: "15+ Năm Kinh Nghiệm",
    description:
      "Hoạt động từ năm 2010, Đức Thịnh có bề dày kinh nghiệm trong đào tạo lái xe với chất lượng ổn định.",
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    icon: Shield,
    title: "Tỷ Lệ Đậu 98%",
    description:
      "Phương pháp giảng dạy hiệu quả, đội ngũ giáo viên kinh nghiệm giúp học viên tự tin vượt qua kỳ thi.",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    icon: Car,
    title: "Xe Thực Hành Hiện Đại",
    description:
      "Đội xe mới từ 2022-2024, bao gồm Toyota, Hyundai đầy đủ trang thiết bị an toàn cho học viên.",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: GraduationCap,
    title: "Giáo Viên Chuyên Nghiệp",
    description:
      "Đội ngũ hơn 50 giáo viên được đào tạo bài bản, có chứng chỉ hành nghề và kinh nghiệm thực tế.",
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    icon: Clock,
    title: "Lịch Học Linh Hoạt",
    description:
      "Nhiều ca học sáng, chiều, tối. Học viên chủ động sắp xếp lịch học phù hợp với công việc.",
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: Users,
    title: "Hỗ Trợ Trọn Gói",
    description:
      "Hỗ trợ làm hồ sơ, ôn tập thi lại miễn phí, tư vấn nghề nghiệp sau khi có bằng lái.",
    color: "text-teal-500",
    bg: "bg-teal-50",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-semibold uppercase tracking-widest mb-3">
            Tại sao chọn chúng tôi
          </span>
          <h2 className="section-title">
            Ưu Điểm Vượt Trội Của Đức Thịnh
          </h2>
          <p className="section-subtitle mx-auto">
            Chúng tôi không chỉ dạy lái xe, chúng tôi đào tạo những lái xe
            an toàn, tự tin và có trách nhiệm.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-7 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-lg transition-all duration-300 group"
              >
                <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={22} className={feature.color} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
