export function validateEmail(email: string): string | null {
  if (!email) return "Vui lòng nhập địa chỉ email";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return "Địa chỉ email không đúng định dạng";
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return "Vui lòng nhập mật khẩu";
  if (password.length < 8) return "Mật khẩu phải chứa ít nhất 8 ký tự";
  return null;
}

export function validateDisplayName(name: string): string | null {
  if (!name) return "Vui lòng nhập tên tài khoản";
  if (name.length < 6 || name.length > 30)
    return "Tên tài khoản phải từ 6 đến 30 ký tự";
  const nameRegex = /^[a-zA-Z0-9_]+$/;
  if (!nameRegex.test(name))
    return "Tên tài khoản chỉ được chứa chữ cái, số và dấu gạch dưới";
  return null;
}

export function validateConfirmPassword(
  password: string,
  confirm: string,
): string | null {
  if (!confirm) return "Vui lòng xác nhận lại mật khẩu";
  if (password !== confirm) return "Mật khẩu xác nhận không trùng khớp";
  return null;
}

export function getPasswordStrength(
  password: string,
): "weak" | "medium" | "strong" | null {
  if (!password) return null;
  if (password.length < 8) return "weak";

  let score = 0;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score >= 2 && password.length >= 10) return "strong";
  if (score >= 1) return "medium";
  return "weak";
}
