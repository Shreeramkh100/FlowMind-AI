import AuthContent from "@/app/auth/components/AuthSection/AuthContent";
import RegisterForm from "@/app/auth/register/components/RegistrationForm";

export default function RegisterPage() {
  return (
    <AuthContent
      activeTab="register"
      title="Create an account"
      description="Get started with FlowMind AI and bring your projects and team together."
    >
      <RegisterForm />
    </AuthContent>
  );
}
