"use client";

import { useState } from "react";
import { Send, CheckCircle, User, Phone, Mail, BookOpen } from "lucide-react";

const COURSES_OPTIONS = [
  { value: "a1", label: "🏍️ Bằng lái xe hạng A1 - từ 1.200.000đ" },
  { value: "b1", label: "🚗 Bằng lái xe hạng B1 - từ 6.500.000đ" },
  { value: "b2", label: "🚙 Bằng lái xe hạng B2 - từ 7.500.000đ" },
  { value: "c", label: "🚛 Bằng lái xe hạng C - từ 9.000.000đ" },
];

const TIME_SLOTS = ["Sáng (7:00 - 11:30)", "Chiều (13:00 - 17:30)", "Tối (18:00 - 21:30)", "Linh hoạt"];

export default function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="card p-12 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">Đăng ký thành công!</h3>
        <p className="text-gray-600 mb-2">
          Cảm ơn bạn đã đăng ký học tại Đức Thịnh.
        </p>
        <p className="text-gray-600 mb-8">
          Tư vấn viên sẽ gọi điện xác nhận cho bạn trong vòng <strong className="text-blue-700">30 phút</strong>.
        </p>
        <div className="bg-blue-50 rounded-xl p-5 text-sm text-blue-800">
          <p className="font-semibold mb-1">Cần hỗ trợ ngay?</p>
          <a href="tel:09091234456" className="text-blue-700 font-bold hover:underline">
            Gọi ngay: 0909 123 456
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-8 flex flex-col gap-5">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-1">Thông Tin Đăng Ký</h2>
        <p className="text-sm text-gray-500">Điền đầy đủ thông tin để chúng tôi tư vấn chính xác nhất</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Họ và tên <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              required
              placeholder="Nguyễn Văn A"
              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Ngày sinh
          </label>
          <input
            type="date"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Số điện thoại <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="tel"
            required
            placeholder="0909 123 456"
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
        <div className="relative">
          <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            placeholder="example@email.com"
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Khóa học đăng ký <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <BookOpen size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <select
            required
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all bg-white appearance-none cursor-pointer"
          >
            <option value="">-- Chọn khóa học --</option>
            {COURSES_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Ca học mong muốn
        </label>
        <div className="grid grid-cols-2 gap-2">
          {TIME_SLOTS.map((slot) => (
            <label key={slot} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="radio" name="timeSlot" value={slot} className="accent-blue-700" />
              <span className="text-sm text-gray-700 group-hover:text-blue-700 transition-colors">
                {slot}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Ghi chú thêm
        </label>
        <textarea
          rows={3}
          placeholder="Thông tin thêm bạn muốn chia sẻ..."
          className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-sm transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary justify-center py-3.5 text-base disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Đang xử lý...
          </span>
        ) : (
          <>
            <Send size={18} />
            Đăng ký ngay
          </>
        )}
      </button>

      <p className="text-xs text-gray-500 text-center">
        Bằng cách đăng ký, bạn đồng ý với{" "}
        <a href="/dieu-khoan-dich-vu" className="text-blue-600 hover:underline">
          điều khoản dịch vụ
        </a>{" "}
        của chúng tôi.
      </p>
    </form>
  );
}
