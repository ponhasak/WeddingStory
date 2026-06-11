"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signUp } from "@/actions/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GoogleButton } from "./google-button";
import { Separator } from "@/components/ui/separator";

const registerSchema = z
  .object({
    full_name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email address." }),
    password: z.string().min(6, { message: "Password must be at least 6 characters." }),
    confirm_password: z.string().min(6, { message: "Please confirm your password." }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match.",
    path: ["confirm_password"],
  });

type FormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const result = await signUp(data);
      if (result.success) {
        setIsSubmitted(true);
        toast.success(result.message || "Registration successful!");
      } else {
        toast.error(result.error || "Failed to sign up.");
      }
    } catch {
      toast.error("An error occurred during registration.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="space-y-6 w-full max-w-md text-center animate-fade-in">
        <h1 className="text-3xl font-bold tracking-tight text-gradient-gold">
          Account Created
        </h1>
        <div className="p-4 bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 rounded-lg border border-amber-200/50">
          <p className="font-medium text-sm">Please check your email!</p>
          <p className="text-xs mt-1 text-muted-foreground">
            We have sent a verification link to your email address. Verify your email to start building your website.
          </p>
        </div>
        <Button
          onClick={() => router.push("/login")}
          className="w-full bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-medium py-6 rounded-lg shadow-md transition"
        >
          Return to Login
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full max-w-md">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-gradient-gold">
          Create Account
        </h1>
        <p className="text-muted-foreground text-sm">
          Join us and start building beautiful wedding websites
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="full_name" className="text-foreground font-medium">
            Full Name
          </Label>
          <Input
            id="full_name"
            type="text"
            placeholder="John Doe"
            {...register("full_name")}
            className="w-full bg-background border-border focus:ring-amber-500 rounded-lg py-5"
            disabled={isLoading}
          />
          {errors.full_name && (
            <p className="text-xs text-destructive">{errors.full_name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground font-medium">
            Email address
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="bride-groom@example.com"
            {...register("email")}
            className="w-full bg-background border-border focus:ring-amber-500 rounded-lg py-5"
            disabled={isLoading}
          />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-foreground font-medium">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            {...register("password")}
            className="w-full bg-background border-border focus:ring-amber-500 rounded-lg py-5"
            disabled={isLoading}
          />
          {errors.password && (
            <p className="text-xs text-destructive">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirm_password" className="text-foreground font-medium">
            Confirm Password
          </Label>
          <Input
            id="confirm_password"
            type="password"
            placeholder="••••••••"
            {...register("confirm_password")}
            className="w-full bg-background border-border focus:ring-amber-500 rounded-lg py-5"
            disabled={isLoading}
          />
          {errors.confirm_password && (
            <p className="text-xs text-destructive">
              {errors.confirm_password.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-medium py-6 rounded-lg shadow-md transition-all duration-200"
          disabled={isLoading}
        >
          {isLoading ? "Creating Account..." : "Create Account"}
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator className="w-full border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>

      <GoogleButton />

      <div className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-amber-600 hover:text-amber-700 font-semibold transition"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}
