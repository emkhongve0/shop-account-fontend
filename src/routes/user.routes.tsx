import LoginPage from "../features/auth/LoginPage";
import RegisterPage from "../features/auth/RegisterPage";
import HomePage from "../pages/HomePage";
import DepositPage from "../features/deposit/DepositPage";
import ProfilePage from "../features/profile/ProfilePage";
import { ROUTES } from "../config/routes.config";

interface UserRoutesProps {
  onNavigate: (page: string) => void;
}

export function getUserRoutes(handleNavigate: UserRoutesProps["onNavigate"]) {
  return [
    {
      path: ROUTES.LOGIN,
      element: <LoginPage onNavigate={handleNavigate} />,
    },
    {
      path: ROUTES.REGISTER,
      element: <RegisterPage onNavigate={handleNavigate} />,
    },
    {
      path: ROUTES.HOME,
      element: <HomePage onNavigate={handleNavigate} />,
    },
    {
      path: ROUTES.PROFILE,
      element: <ProfilePage />,
    },
    {
      path: ROUTES.DEPOSIT,
      element: <DepositPage />,
    },
    {
      path: ROUTES.FORGOT_PASSWORD,
      element: (
        <div className="p-8 text-center bg-white rounded-xl shadow-sm max-w-md mx-auto mt-20 font-sans">
          <p className="text-slate-600 font-medium">Tính năng đang cập nhật</p>
        </div>
      ),
    },
  ];
}
