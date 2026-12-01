import AuthContent from "@/app/auth/components/AuthSection/AuthContent";
import LoginForm from "@/app/auth/login/components/LoginForm";

export default function LoginPage() {
  return (
    <AuthContent
      activeTab="login"
      title="Welcome back"
      description="Sign in to access your projects, manage tasks, and collaborate with your team."
    >
      <LoginForm />
    </AuthContent>
  );
}
