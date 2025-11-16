import { useState } from "react";
import AuthForm from "@/components/AuthForm";
import { ShoppingBag } from "lucide-react";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register" | "reset">("login");

  const handleSubmit = (data: any) => {
    console.log("Auth form submitted:", data);
    // todo: remove mock functionality - handle actual authentication
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex flex-col justify-center px-4 py-12">
        <div className="max-w-md mx-auto w-full space-y-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <ShoppingBag className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              {mode === "login" && "Вход в личный кабинет"}
              {mode === "register" && "Регистрация"}
              {mode === "reset" && "Восстановление пароля"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {mode === "login" && "Войдите, чтобы управлять своими бонусами"}
              {mode === "register" && "Создайте аккаунт для участия в программе лояльности"}
              {mode === "reset" && "Введите ваш email для восстановления пароля"}
            </p>
          </div>

          <div className="bg-card rounded-xl p-6 shadow-sm border border-card-border">
            <AuthForm mode={mode} onModeChange={setMode} onSubmit={handleSubmit} />
          </div>

          {mode === "login" && (
            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                Нажимая "Войти", вы соглашаетесь с условиями программы лояльности
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
