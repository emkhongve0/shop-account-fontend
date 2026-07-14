import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import AuthCard from "../../components/AuthCard";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import { validateEmail, validatePassword } from "../../lib/validation";
import axiosClient from "../../config/axiosClient";

// Cập nhật: Thêm dấu ? để onNavigate trở thành tùy chọn, tránh lỗi IntrinsicAttributes
interface RegisterPageProps {
  onNavigate?: (page: string) => void;
}

interface RegisterResponse {
  success: boolean;
  message: string;
}

export default function RegisterPage({ onNavigate }: RegisterPageProps) {
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [touched, setTouched] = useState({
    displayName: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const [apiError, setApiError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = "Đăng ký tài khoản | Hệ thống giao dịch tự động Shop MMO";
    nameRef.current?.focus();
  }, []);

  // Hàm tính toán độ mạnh/yếu của mật khẩu để phục vụ hiển thị UI
  const getPasswordStrength = (
    pass: string,
  ): "weak" | "medium" | "strong" | null => {
    if (!pass) return null;
    if (pass.length < 8) return "weak";

    let criteriaCount = 0;
    if (/[a-z]/.test(pass)) criteriaCount++;
    if (/[A-Z]/.test(pass)) criteriaCount++;
    if (/[0-9]/.test(pass)) criteriaCount++;
    if (/[^a-zA-Z0-9]/.test(pass)) criteriaCount++;

    if (criteriaCount >= 4) return "strong";
    if (criteriaCount >= 2) return "medium";
    return "weak";
  };

  const strengthLevel = getPasswordStrength(password);

  const emailError = touched.email ? validateEmail(email) : null;
  const passwordError = touched.password ? validatePassword(password) : null;

  const displayNameError =
    touched.displayName &&
    (displayName.trim().length < 6 || displayName.trim().length > 30)
      ? "Tên hiển thị bắt buộc phải từ 6 đến 30 ký tự."
      : touched.displayName && /^\d+$/.test(displayName)
        ? "Tên hiển thị không được phép chứa toàn bộ chữ số."
        : null;

  const confirmPasswordError =
    touched.confirmPassword && password !== confirmPassword
      ? "Nhập lại mật khẩu không trùng khớp với mật khẩu đã đặt."
      : null;

  const isValid =
    !validateEmail(email) &&
    !validatePassword(password) &&
    !(displayName.trim().length < 6 || displayName.trim().length > 30) &&
    !/^\d+$/.test(displayName) &&
    password === confirmPassword;

  const registerMutation = useMutation({
    mutationFn: async () => {
      setApiError(null);
      // Sửa lỗi đường dẫn thừa khoảng trắng "/auth/register  "
      return axiosClient.post<unknown, RegisterResponse>("/auth/register", {
        displayName,
        email,
        password,
        confirmPassword,
      });
    },
    onSuccess: () => {
      setApiError(null);
      // Giữ nguyên logic cũ: gọi onNavigate nếu có và điều hướng
      onNavigate?.("dang-nhap");
      setTimeout(() => {
        navigate("/dang-nhap");
      }, 3500);
    },
    onError: (error: Error) => {
      setApiError(error.message);
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({
      displayName: true,
      email: true,
      password: true,
      confirmPassword: true,
    });
    setApiError(null);

    if (!isValid) return;

    registerMutation.mutate();
  }

  return (
    <AuthCard
      title="Tạo tài khoản mới"
      description="Thiết lập thông tin của bạn để tham gia nền tảng giao dịch Shop MMO"
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {registerMutation.isSuccess && (
          <Alert type="success">
            {registerMutation.data?.message ||
              "Đăng ký thành công! Vui lòng kiểm tra Email."}
          </Alert>
        )}

        {apiError && <Alert type="error">{apiError}</Alert>}

        <Input
          ref={nameRef}
          label="Tên hiển thị (Từ 6 - 30 ký tự)"
          type="text"
          placeholder="Nguyễn Văn B"
          value={displayName}
          required
          onChange={(e) => {
            setDisplayName(e.target.value);
            setTouched((t) => ({ ...t, displayName: true }));
          }}
          onBlur={() => setTouched((t) => ({ ...t, displayName: true }))}
          error={displayNameError ?? undefined}
          success={
            touched.displayName && !displayNameError && displayName.length >= 6
          }
        />

        <Input
          label="Địa chỉ Email"
          type="email"
          placeholder="taikhoantot@gmail.com"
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
          label="Mật khẩu (Tối thiểu 8 ký tự)"
          placeholder="••••••••"
          value={password}
          required
          autoComplete="new-password"
          onChange={(e) => {
            setPassword(e.target.value);
            setTouched((t) => ({ ...t, password: true }));
          }}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={passwordError ?? undefined}
          success={touched.password && !passwordError && password.length >= 8}
          showStrength={password.length > 0}
          strengthLevel={strengthLevel}
        />

        <PasswordInput
          label="Nhập lại mật khẩu"
          placeholder="••••••••"
          value={confirmPassword}
          required
          autoComplete="new-password"
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setTouched((t) => ({ ...t, confirmPassword: true }));
          }}
          onBlur={() => setTouched((t) => ({ ...t, confirmPassword: true }))}
          error={confirmPasswordError ?? undefined}
          success={
            touched.confirmPassword &&
            !confirmPasswordError &&
            confirmPassword.length >= 8
          }
        />

        <Button
          type="submit"
          loading={registerMutation.isPending}
          disabled={registerMutation.isPending || registerMutation.isSuccess}
        >
          {registerMutation.isSuccess
            ? "Đang xử lý tạo tài khoản..."
            : "Đăng ký ngay"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Bạn đã có tài khoản rồi?{" "}
        <Link
          to="/dang-nhap"
          className="text-[#2563EB] hover:text-[#1d4ed8] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
        >
          Đăng nhập ngay
        </Link>
      </p>
    </AuthCard>
  );
}
