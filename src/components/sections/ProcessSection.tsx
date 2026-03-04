const STEPS = [
  {
    step: "01",
    title: "Tư vấn & Đăng ký",
    description:
      "Liên hệ với chúng tôi qua điện thoại, Zalo hoặc đến trực tiếp trung tâm để được tư vấn miễn phí và chọn khóa học phù hợp.",
    icon: "📋",
  },
  {
    step: "02",
    title: "Học lý thuyết",
    description:
      "Học các quy tắc luật giao thông, biển báo đường bộ và các kiến thức cần thiết. Có thể học online hoặc tại trung tâm.",
    icon: "📚",
  },
  {
    step: "03",
    title: "Thực hành sa hình",
    description:
      "Luyện tập các bài thi sa hình (đường truyền, góc cua, dốc...) cho đến khi thành thạo dưới sự hướng dẫn của giáo viên.",
    icon: "🎯",
  },
  {
    step: "04",
    title: "Thực hành đường trường",
    description:
      "Luyện tập lái xe trên đường thực tế, học cách xử lý các tình huống giao thông đa dạng an toàn và hiệu quả.",
    icon: "🚗",
  },
  {
    step: "05",
    title: "Ôn tập thi",
    description:
      "Thi thử nhiều lần với bộ đề thực tế. Đội ngũ giáo viên hỗ trợ tận tình giúp học viên tự tin bước vào kỳ thi.",
    icon: "📝",
  },
  {
    step: "06",
    title: "Nhận bằng lái",
    description:
      "Hoàn thành kỳ thi sát hạch và nhận bằng lái xe. Đức Thịnh hỗ trợ làm thủ tục nhanh chóng, đơn giản.",
    icon: "🏆",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-blue-700 text-sm font-semibold uppercase tracking-widest mb-3">
            Quy trình học
          </span>
          <h2 className="section-title">
            6 Bước Đơn Giản Để Có Bằng Lái
          </h2>
          <p className="section-subtitle mx-auto">
            Chúng tôi thiết kế quy trình học tập rõ ràng, giúp bạn dễ
            dàng theo dõi tiến độ và đạt kết quả tốt nhất.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step, index) => (
            <div key={step.step} className="relative group">
              <div className="p-6 rounded-2xl border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 bg-white h-full">
                {/* Step number */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{step.icon}</div>
                  <div className="text-5xl font-extrabold text-gray-100 group-hover:text-blue-100 transition-colors leading-none">
                    {step.step}
                  </div>
                </div>

                <h3 className="text-base font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>

                {/* Connector */}
                {index < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-blue-200 z-10 transform -translate-y-1/2" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
