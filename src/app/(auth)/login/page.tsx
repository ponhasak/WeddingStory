import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your WeddingStory account to manage your wedding websites.",
};

export default function LoginPage() {
  return <LoginForm />;
}
