export const SITE_CONFIG = {
  name: "Trung tâm Đào Tạo Lái Xe Đức Thịnh",
  shortName: "Đức Thịnh",
  description:
    "Trung tâm đào tạo lái xe Đức Thịnh - Uy tín hàng đầu, giảng dạy chuyên nghiệp, tỷ lệ đậu cao. Đào tạo bằng lái xe B1, B2, C và các hạng khác.",
  url: "https://daotaolaixeducthinh.vn",
  phone: "0909 123 456",
  phoneAlt: "028 3812 3456",
  email: "info@daotaolaixeducthinh.vn",
  address: "123 Đường Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh",
  mapUrl: "https://maps.google.com/?q=Quan7,HoChiMinh",
  fanpage: "https://facebook.com/daotaolaixeducthinh",
  zalo: "https://zalo.me/0909123456",
  youtube: "https://youtube.com/@daotaolaixeducthinh",
  workingHours: "Thứ 2 - Chủ nhật: 7:00 - 18:00",
  established: "2010",
  logoText: "Đức Thịnh",
};

export const NAV_LINKS = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu", href: "/gioi-thieu" },
  {
    label: "Khóa học",
    href: "/khoa-hoc",
    children: [
      { label: "Bằng lái hạng B1", href: "/khoa-hoc/bang-lai-b1" },
      { label: "Bằng lái hạng B2", href: "/khoa-hoc/bang-lai-b2" },
      { label: "Bằng lái hạng C", href: "/khoa-hoc/bang-lai-c" },
      { label: "Bằng lái xe máy A1", href: "/khoa-hoc/bang-lai-a1" },
    ],
  },
  { label: "Bảng giá", href: "/bang-gia" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Liên hệ", href: "/lien-he" },
];

export const COURSES = [
  {
    id: "b1",
    title: "Bằng lái hạng B1",
    description:
      "Dành cho xe ô tô dưới 9 chỗ, không kinh doanh vận tải. Phù hợp cho người đi làm và gia đình.",
    duration: "3-4 tháng",
    price: "6.500.000",
    hours: "420 giờ",
    icon: "🚗",
    features: [
      "Lý thuyết luật giao thông",
      "Thực hành sa hình",
      "Thực hành đường trường",
      "Thi thử nhiều lần",
    ],
    badge: "Phổ biến nhất",
    badgeColor: "bg-blue-100 text-blue-700",
    highlight: true,
  },
  {
    id: "b2",
    title: "Bằng lái hạng B2",
    description:
      "Dành cho xe ô tô dưới 9 chỗ, có kinh doanh vận tải. Mở rộng cơ hội nghề nghiệp.",
    duration: "4-5 tháng",
    price: "7.500.000",
    hours: "560 giờ",
    icon: "🚙",
    features: [
      "Lý thuyết nâng cao",
      "Thực hành chuyên sâu",
      "Kỹ năng lái an toàn",
      "Hỗ trợ thi sát hạch",
    ],
    badge: "Chuyên nghiệp",
    badgeColor: "bg-green-100 text-green-700",
    highlight: false,
  },
  {
    id: "c",
    title: "Bằng lái hạng C",
    description:
      "Dành cho xe tải trọng trên 3.5 tấn. Cơ hội việc làm cao trong ngành vận tải.",
    duration: "5-6 tháng",
    price: "9.000.000",
    hours: "700 giờ",
    icon: "🚛",
    features: [
      "Kỹ thuật lái xe tải",
      "An toàn vận chuyển hàng",
      "Thực hành thực tế",
      "Hỗ trợ tìm việc làm",
    ],
    badge: "Nhiều việc làm",
    badgeColor: "bg-amber-100 text-amber-700",
    highlight: false,
  },
  {
    id: "a1",
    title: "Bằng lái xe máy A1",
    description:
      "Bằng lái xe máy dưới 175cc. Nhanh chóng, tiện lợi cho di chuyển hàng ngày.",
    duration: "1-2 tháng",
    price: "1.200.000",
    hours: "84 giờ",
    icon: "🏍️",
    features: [
      "Lý thuyết cơ bản",
      "Thực hành an toàn",
      "Thi lý thuyết online",
      "Hỗ trợ sát hạch",
    ],
    badge: "Nhanh nhất",
    badgeColor: "bg-purple-100 text-purple-700",
    highlight: false,
  },
];

export const STATS = [
  { value: "15+", label: "Năm kinh nghiệm", icon: "🏆" },
  { value: "50.000+", label: "Học viên đã tốt nghiệp", icon: "👨‍🎓" },
  { value: "98%", label: "Tỷ lệ thi đậu", icon: "✅" },
  { value: "50+", label: "Giáo viên chuyên nghiệp", icon: "👨‍🏫" },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Nguyễn Văn An",
    role: "Kỹ sư phần mềm",
    content:
      "Tôi học lái xe tại Đức Thịnh và rất hài lòng. Giáo viên tận tâm, kiên nhẫn và chuyên nghiệp. Thi đậu ngay lần đầu tiên!",
    rating: 5,
    course: "Bằng B2",
    avatar: "NA",
  },
  {
    id: 2,
    name: "Trần Thị Bích",
    role: "Nhân viên văn phòng",
    content:
      "Chương trình học rõ ràng, bài bản. Xe thực hành mới và thoải mái. Thầy giáo dạy rất dễ hiểu. Tôi đã đậu bằng B1 chỉ sau 3 tháng học.",
    rating: 5,
    course: "Bằng B1",
    avatar: "TB",
  },
  {
    id: 3,
    name: "Lê Hoàng Nam",
    role: "Chủ doanh nghiệp",
    content:
      "Đội ngũ nhân viên nhiệt tình, hỗ trợ tốt. Môi trường học tập chuyên nghiệp. Đặc biệt là giáo trình thực hành rất sát với bài thi.",
    rating: 5,
    course: "Bằng C",
    avatar: "LN",
  },
  {
    id: 4,
    name: "Phạm Minh Tuấn",
    role: "Sinh viên đại học",
    content:
      "Học phí hợp lý, có nhiều ưu đãi cho sinh viên. Giáo viên trẻ năng động, phương pháp giảng dạy hiện đại. Rất recommend!",
    rating: 5,
    course: "Bằng A1",
    avatar: "PT",
  },
];

export const BLOG_POSTS = [
  {
    id: 1,
    slug: "kinh-nghiem-hoc-lai-xe-o-to-cho-nguoi-moi",
    title: "Kinh nghiệm học lái xe ô tô cho người mới bắt đầu",
    excerpt:
      "Những lưu ý quan trọng giúp bạn học lái xe hiệu quả, nhanh chóng và an toàn từ những bước đầu tiên.",
    category: "Kinh nghiệm",
    date: "2026-02-15",
    readTime: "5 phút",
    image: "/blog/kinh-nghiem-hoc-lai-xe.jpg",
    featured: true,
  },
  {
    id: 2,
    slug: "quy-trinh-thi-sat-hach-bang-lai-xe-b1-b2",
    title: "Quy trình thi sát hạch bằng lái xe B1, B2 mới nhất 2026",
    excerpt:
      "Cập nhật quy trình thi sát hạch bằng lái xe mới nhất, giúp bạn chuẩn bị tốt nhất cho kỳ thi.",
    category: "Thủ tục",
    date: "2026-02-10",
    readTime: "7 phút",
    image: "/blog/quy-trinh-thi-sat-hach.jpg",
    featured: false,
  },
  {
    id: 3,
    slug: "ky-nang-lai-xe-an-toan-trong-mua",
    title: "Kỹ năng lái xe an toàn trong mùa mưa",
    excerpt:
      "Những kỹ năng và lưu ý quan trọng giúp bạn lái xe an toàn trong điều kiện đường ướt và tầm nhìn hạn chế.",
    category: "Kỹ năng",
    date: "2026-01-28",
    readTime: "6 phút",
    image: "/blog/lai-xe-mua.jpg",
    featured: false,
  },
];

export const FAQS = [
  {
    question: "Học lái xe tại Đức Thịnh mất bao lâu?",
    answer:
      "Tùy vào từng hạng bằng lái, thời gian học dao động từ 1-6 tháng. Bằng A1 khoảng 1-2 tháng, bằng B1 khoảng 3-4 tháng, bằng B2 khoảng 4-5 tháng và bằng C khoảng 5-6 tháng.",
  },
  {
    question: "Chi phí học lái xe bao gồm những gì?",
    answer:
      "Chi phí bao gồm: học phí lý thuyết, thực hành sa hình, thực hành đường trường, tài liệu học tập, và phí thi sát hạch lần đầu. Đức Thịnh cam kết không phát sinh thêm chi phí.",
  },
  {
    question: "Nếu thi trượt có được thi lại không?",
    answer:
      "Có. Đức Thịnh hỗ trợ học viên ôn tập thêm miễn phí và hỗ trợ thi lại. Chúng tôi cam kết đồng hành cùng học viên cho đến khi đậu bằng.",
  },
  {
    question: "Xe thực hành có mới không?",
    answer:
      "Đội xe thực hành của Đức Thịnh luôn được đổi mới định kỳ, đảm bảo an toàn và thoải mái cho học viên. Hiện tại chúng tôi sử dụng các dòng xe Toyota và Hyundai đời 2022-2024.",
  },
  {
    question: "Có ưu đãi gì cho học viên đăng ký nhóm không?",
    answer:
      "Có! Học viên đăng ký nhóm từ 3 người trở lên được giảm 10-15% học phí. Liên hệ với chúng tôi để biết thêm chi tiết về các chương trình ưu đãi hiện hành.",
  },
];
