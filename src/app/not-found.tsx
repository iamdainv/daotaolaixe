"use client";

import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-4">
        <div className="text-8xl mb-6">🚗</div>
        <h1 className="text-6xl font-extrabold text-blue-700 mb-3">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Trang không tìm thấy</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">
            <Home size={16} />
            Về trang chủ
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-outline"
          >
            <ArrowLeft size={16} />
            Quay lại
          </button>
        </div>
      </div>
    </div>
  );
}
