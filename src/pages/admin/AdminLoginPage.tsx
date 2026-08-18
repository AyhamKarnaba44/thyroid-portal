import { useState, type FormEvent } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { authService } from "@/services/authService";

export function AdminLoginPage() {
  const { login, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState(authService.demoCredentials.email);
  const [password, setPassword] = useState(authService.demoCredentials.password);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      await login({ email, password });
      showToast("تم تسجيل الدخول بنجاح");
      navigate("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-container-low px-4">
      <div className="w-full max-w-sm rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-8 shadow-sm">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <h1 className="text-center text-headline-md font-bold text-on-surface">تسجيل دخول لوحة التحكم</h1>
        <p className="mt-1 text-center text-body-md text-on-surface-variant">هذه بيانات تجريبية للعرض فقط، لا يوجد تحقق حقيقي من الهوية.</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <Input
            id="email"
            label="البريد الإلكتروني"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail className="h-4 w-4" />}
            required
          />
          <Input
            id="password"
            label="كلمة المرور"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<Lock className="h-4 w-4" />}
            required
          />
          {error && <p className="text-label-md text-error">{error}</p>}
          <Button type="submit" isLoading={isLoading} icon={<LogIn className="h-4 w-4" />} className="mt-2 w-full">
            تسجيل الدخول
          </Button>
        </form>

        <div className="mt-6 rounded-md bg-surface-container-low p-3 text-label-sm text-on-surface-variant">
          <p className="font-semibold">بيانات تجريبية:</p>
          <p>{authService.demoCredentials.email}</p>
          <p>{authService.demoCredentials.password}</p>
        </div>
      </div>
    </div>
  );
}
