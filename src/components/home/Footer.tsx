// --- Footer.tsx ---
export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
          <div>
            <span className="font-bold text-[#334155] text-sm block mb-3">
              SocialMarket MMO
            </span>
            <p className="text-xs text-slate-500 leading-relaxed">
              Sàn giao dịch tài khoản mạng xã hội trung gian uy tín, chất lượng
              số 1 Việt Nam.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Liên kết nhanh
            </h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Trang chủ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Tài khoản Hot
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Chính sách
            </h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Điều khoản dịch vụ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Bảo mật thông tin
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              Hỗ trợ khách hàng
            </h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>Hệ thống chạy tự động 24/7</li>
              <li>Thanh toán an toàn trung gian (Escrow Protection)</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-100 pt-6 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© 2026 SocialMarket. Đã đăng ký bản quyền thương hiệu.</p>
          <p>
            Giao dịch tự động an toàn · Hệ thống kiểm duyệt người bán độc quyền
          </p>
        </div>
      </div>
    </footer>
  );
}
