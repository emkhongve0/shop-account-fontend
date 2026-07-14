import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import AuthCard from "../../components/AuthCard";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import Checkbox from "../../components/ui/Checkbox";
import Alert from "../../components/ui/Alert";
import { validateEmail, validatePassword } from "../../lib/validation";
import axiosClient from "../../config/axiosClient";
import { useAuthStore } from "../../stores/authStore";

// 1. Định nghĩa Interface Props để nhận từ Router
interface LoginPageProps {
  onNavigate?: (page: string) => void;
}

// 2. Định nghĩa Interface cấu trúc trả về từ Backend
interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: {
      id: number;
      displayName: string;
      email: string;
      status: string;
      role: string;
    };
  };
}

export default function LoginPage({ onNavigate }: LoginPageProps) {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [apiError, setApiError] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  // Tối ưu SEO
  useEffect(() => {
    document.title =
      "Đăng nhập tài khoản | Hệ thống giao dịch tự động Shop MMO";
    emailRef.current?.focus();
  }, []);

  const emailError = touched.email ? validateEmail(email) : null;
  const passwordError = touched.password ? validatePassword(password) : null;
  const isValid = !validateEmail(email) && !validatePassword(password);

  const loginMutation = useMutation({
    mutationFn: async () => {
      return axiosClient.post<unknown, LoginResponse>("/auth/login", {
        email,
        password,
      });
    },
    onSuccess: (res: LoginResponse) => {
      const { user, accessToken, refreshToken } = res.data;
      setAuth(user, accessToken, refreshToken);

      // Kích hoạt hàm tương thích ngược (đã map "home" thành "/trang-chu" ở file AppRoutes)
      onNavigate?.("home");

      // ĐIỀU HƯỚNG CHUẨN XÁC: Chuyển hướng cứng qua react-router-dom về trang chủ tiếng Việt
      navigate("/trang-chu");
    },
    onError: (error: Error) => {
      setApiError(error.message);
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ email: true, password: true });
    setApiError(null);
    if (!isValid) return;

    loginMutation.mutate();
  }

  return (
    <AuthCard
      title="Chào mừng trở lại"
      description="Đăng nhập tài khoản của bạn để tiếp tục"
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {loginMutation.isSuccess && (
          <Alert type="success">
            Đăng nhập thành công! Đang chuyển hướng...
          </Alert>
        )}
        {apiError && <Alert type="error">{apiError}</Alert>}

        <Input
          ref={emailRef}
          label="Địa chỉ Email"
          type="email"
          placeholder="tenbancuatoi@gmail.com"
          value={email}
          required
          autoComplete="email"
          onChange={(e) => {
            setEmail(e.target.value);
            setTouched((t) => ({ ...t, email: true }));
          }}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={emailError ?? undefined}
          success={touched.email && !emailError && email.length > 0}
        />

        <PasswordInput
          label="Mật khẩu"
          placeholder="••••••••"
          value={password}
          required
          autoComplete="current-password"
          onChange={(e) => {
            setPassword(e.target.value);
            setTouched((t) => ({ ...t, password: true }));
          }}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={passwordError ?? undefined}
          success={touched.password && !passwordError && password.length > 0}
        />

        <div className="flex items-center justify-between">
          <Checkbox
            id="remember"
            label="Ghi nhớ đăng nhập"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <Link
            to="/quen-mat-khau"
            className="text-sm text-[#2563EB] hover:text-[#1d4ed8] font-medium transition-colors"
          >
            Quên mật khẩu?
          </Link>
        </div>

        <Button
          type="submit"
          loading={loginMutation.isPending}
          disabled={loginMutation.isPending || loginMutation.isSuccess}
        >
          {loginMutation.isPending ? "Đang xử lý..." : "Đăng nhập"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Bạn chưa có tài khoản?{" "}
        <Link
          to="/dang-ky"
          className="text-[#2563EB] hover:text-[#1d4ed8] font-semibold transition-colors"
        >
          Đăng ký tài khoản mới
        </Link>
      </p>
    </AuthCard>
  );
}
