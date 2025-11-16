import { useState } from "react";
import AuthForm from '../AuthForm';

export default function AuthFormExample() {
  const [mode, setMode] = useState<"login" | "register" | "reset">("login");

  return (
    <div className="max-w-md mx-auto p-4">
      <AuthForm
        mode={mode}
        onModeChange={setMode}
        onSubmit={(data) => console.log("Form data:", data)}
      />
    </div>
  );
}
