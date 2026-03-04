import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import CoursesSection from "@/components/sections/CoursesSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";
import ProcessSection from "@/components/sections/ProcessSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactMapSection from "@/components/sections/ContactMapSection";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Học Lái Xe Uy Tín TP.HCM`,
  description:
    "Đào Tạo Lái Xe Đức Thịnh - Trung tâm học lái xe uy tín TP.HCM. Đào tạo bằng B1, B2, C. Tỷ lệ đậu 98%. Học phí hợp lý. Đội ngũ giáo viên chuyên nghiệp. Gọi ngay: 0909 123 456.",
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <CoursesSection />
      <WhyChooseSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <BlogSection />
      <ContactMapSection />
      <CtaSection />
    </>
  );
}
