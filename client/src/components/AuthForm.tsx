import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";

interface AuthFormProps {
  mode: "login" | "register" | "reset";
  onSubmit?: (data: any) => void;
  onModeChange?: (mode: "login" | "register" | "reset") => void;
}

export default function AuthForm({ mode, onSubmit, onModeChange }: AuthFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
    firstName: "",
    lastName: "",
    email: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    onSubmit?.(formData);
  };

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {mode === "register" && (
        <>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="firstName">Имя *</Label>
              <Input
                id="firstName"
                type="text"
                placeholder="Иван"
                value={formData.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                required
                data-testid="input-firstname"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Фамилия *</Label>
              <Input
                id="lastName"
                type="text"
                placeholder="Иванов"
                value={formData.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                required
                data-testid="input-lastname"
              />
            </div>
          </div>
        </>
      )}

      {mode !== "reset" && (
        <div className="space-y-2">
          <Label htmlFor="phone">Номер телефона *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+7 (___) ___-__-__"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            required
            data-testid="input-phone"
          />
        </div>
      )}

      {mode === "register" && (
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="example@mail.ru"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            required
            data-testid="input-email"
          />
        </div>
      )}

      {mode === "reset" && (
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Введите ваш email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            required
            data-testid="input-email"
          />
          <p className="text-xs text-muted-foreground">
            Мы отправим ссылку для восстановления пароля на указанный email
          </p>
        </div>
      )}

      {mode !== "reset" && (
        <div className="space-y-2">
          <Label htmlFor="password">Пароль *</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Введите пароль"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              required
              data-testid="input-password"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover-elevate rounded p-1"
              data-testid="button-toggle-password"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      )}

      {mode === "register" && (
        <>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Подтвердите пароль *</Label>
            <Input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Повторите пароль"
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              required
              data-testid="input-confirm-password"
            />
          </div>
          <div className="flex items-start gap-2">
            <Checkbox
              id="agreeTerms"
              checked={formData.agreeTerms}
              onCheckedChange={(checked) =>
                handleChange("agreeTerms", checked as boolean)
              }
              data-testid="checkbox-terms"
            />
            <Label htmlFor="agreeTerms" className="text-sm font-normal cursor-pointer">
              Я согласен с условиями программы лояльности и политикой
              конфиденциальности
            </Label>
          </div>
        </>
      )}

      <Button
        type="submit"
        className="w-full"
        size="lg"
        data-testid="button-submit"
      >
        {mode === "login" && "Войти"}
        {mode === "register" && "Зарегистрироваться"}
        {mode === "reset" && "Отправить ссылку"}
      </Button>

      {mode === "login" && (
        <div className="text-center space-y-2">
          <button
            type="button"
            onClick={() => onModeChange?.("reset")}
            className="text-sm text-primary hover:underline"
            data-testid="link-forgot-password"
          >
            Забыли пароль?
          </button>
          <p className="text-sm text-muted-foreground">
            Нет аккаунта?{" "}
            <button
              type="button"
              onClick={() => onModeChange?.("register")}
              className="text-primary hover:underline font-medium"
              data-testid="link-register"
            >
              Зарегистрироваться
            </button>
          </p>
        </div>
      )}

      {mode === "register" && (
        <p className="text-sm text-muted-foreground text-center">
          Уже есть аккаунт?{" "}
          <button
            type="button"
            onClick={() => onModeChange?.("login")}
            className="text-primary hover:underline font-medium"
            data-testid="link-login"
          >
            Войти
          </button>
        </p>
      )}

      {mode === "reset" && (
        <p className="text-sm text-muted-foreground text-center">
          <button
            type="button"
            onClick={() => onModeChange?.("login")}
            className="text-primary hover:underline font-medium"
            data-testid="link-back-to-login"
          >
            Вернуться к входу
          </button>
        </p>
      )}
    </form>
  );
}
