import { type ReactNode } from "react";

interface AuthCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

function AppLogo() {
  return (
    <div className="flex items-center justify-center mb-6">
      <div className="relative">
        <div className="w-12 h-12 rounded-2xl bg-[#2563EB] shadow-lg shadow-blue-500/30 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#10B981] border-2 border-white" />
      </div>
    </div>
  );
}

export default function AuthCard({
  title,
  description,
  children,
}: AuthCardProps) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-slate-50">
      <div className="w-full max-w-[420px]">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 px-8 py-9 sm:px-10">
          <AppLogo />

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#334155] tracking-tight">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">{description}</p>
          </div>

          {children}
        </div>

        <div className="mt-6 text-center text-xs text-slate-400 space-x-1">
          <span>Bằng việc tiếp tục, bạn đồng ý với</span>
          <a href="#" className="text-[#2563EB] hover:underline">
            Điều khoản dịch vụ
          </a>
          <span>và</span>
          <a href="#" className="text-[#2563EB] hover:underline">
            Chính sách bảo mật
          </a>
          <span>của chúng tôi.</span>
        </div>
      </div>
    </div>
  );
}
