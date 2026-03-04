"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/lib/constants";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <span className="inline-block text-blue-700 text-sm font-semibold uppercase tracking-widest mb-3">
              FAQ
            </span>
            <h2 className="section-title">Câu Hỏi Thường Gặp</h2>
            <p className="section-subtitle mx-auto">
              Những thắc mắc phổ biến của học viên về chương trình học tại Đức Thịnh.
            </p>
          </div>

          {/* Accordion */}
          <div className="flex flex-col gap-3">
            {FAQS.map((faq, index) => (
              <div
                key={index}
                className={`card overflow-hidden transition-all duration-200 ${
                  openIndex === index ? "ring-1 ring-blue-200" : ""
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left gap-4"
                >
                  <span className={`font-semibold text-base ${openIndex === index ? "text-blue-700" : "text-gray-900"}`}>
                    {faq.question}
                  </span>
                  <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    openIndex === index ? "bg-blue-700 text-white" : "bg-gray-100 text-gray-600"
                  }`}>
                    {openIndex === index ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
