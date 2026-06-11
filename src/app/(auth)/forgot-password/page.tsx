import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata = {
  title: "Forgot Password",
  description: "Reset your password to regain access to your WeddingStory account.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6 w-full max-w-md">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gradient-gold">
          Recover Password
        </h1>
        <p className="text-muted-foreground text-sm">
          Enter your email address to receive a password reset link
        </p>
      </div>
      <ForgotPasswordForm />
    </div>
  );
}
