"use client";

import { useState } from "react";
import { useAuth } from "@/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { updatePassword } from "@/actions/auth";

const profileSchema = z.object({
  full_name: z.string().min(2, { message: "Name must be at least 2 characters." }),
});

const passwordSchema = z
  .object({
    password: z.string().min(6, { message: "Password must be at least 6 characters." }),
    confirm_password: z.string().min(6, { message: "Please confirm your password." }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match.",
    path: ["confirm_password"],
  });

type ProfileFormData = z.infer<typeof profileSchema>;
type PasswordFormData = z.infer<typeof passwordSchema>;

export default function SettingsPage() {
  const { profile, user } = useAuth();
  const [isProfileLoading, setIsProfileLoading] = useState(false);
  const [isPasswordLoading, setIsPasswordLoading] = useState(false);
  const supabase = createClient();

  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: profileErrors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: profile?.full_name || "",
    },
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const onUpdateProfile = async (data: ProfileFormData) => {
    if (!user) return;
    setIsProfileLoading(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: data.full_name,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);

      if (error) {
        toast.error(error.message);
      } else {
        toast.success("Profile updated successfully!");
      }
    } catch {
      toast.error("Failed to update profile.");
    } finally {
      setIsProfileLoading(false);
    }
  };

  const onUpdatePassword = async (data: PasswordFormData) => {
    setIsPasswordLoading(true);
    try {
      const result = await updatePassword(data.password);
      if (result.success) {
        toast.success(result.message);
        resetPasswordForm();
      } else {
        toast.error(result.error || "Failed to update password.");
      }
    } catch {
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsPasswordLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in select-none">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground font-playfair">
          Account Settings
        </h1>
        <p className="text-muted-foreground text-sm font-light mt-1">
          Manage your personal details and adjust account security preferences.
        </p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-muted border border-border/60 p-1 rounded-lg">
          <TabsTrigger value="profile" className="rounded-md font-semibold text-sm">Profile Details</TabsTrigger>
          <TabsTrigger value="security" className="rounded-md font-semibold text-sm">Security & Password</TabsTrigger>
        </TabsList>

        {/* Profile Details Tab */}
        <TabsContent value="profile" className="pt-6">
          <form onSubmit={handleSubmitProfile(onUpdateProfile)}>
            <Card className="bg-card border border-border shadow-sm max-w-xl">
              <CardHeader>
                <CardTitle className="font-playfair text-lg font-bold">Profile Info</CardTitle>
                <CardDescription className="text-xs font-light">Update your public profile name and avatar</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue={profile?.email || ""}
                    disabled
                    className="bg-muted/50 border-border text-muted-foreground font-light py-5 rounded-lg"
                  />
                  <p className="text-[10px] text-muted-foreground font-light">Email addresses cannot be changed directly.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-medium">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    {...registerProfile("full_name")}
                    placeholder="Sophany Khmer"
                    className="border-border focus:ring-amber-500 py-5 rounded-lg"
                  />
                  {profileErrors.full_name && (
                    <p className="text-xs text-destructive">{profileErrors.full_name.message}</p>
                  )}
                </div>
              </CardContent>
              <CardFooter className="border-t border-border pt-4">
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold rounded-lg shadow-sm px-6 py-5 ml-auto"
                  disabled={isProfileLoading}
                >
                  {isProfileLoading ? "Saving changes..." : "Save Profile"}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>

        {/* Security / Password Tab */}
        <TabsContent value="security" className="pt-6">
          <form onSubmit={handleSubmitPassword(onUpdatePassword)}>
            <Card className="bg-card border border-border shadow-sm max-w-xl">
              <CardHeader>
                <CardTitle className="font-playfair text-lg font-bold">Change Password</CardTitle>
                <CardDescription className="text-xs font-light">Ensure your account is protected with a secure password</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pass" className="text-foreground font-medium">New Password</Label>
                  <Input
                    id="pass"
                    type="password"
                    {...registerPassword("password")}
                    placeholder="••••••••"
                    className="border-border focus:ring-amber-500 py-5 rounded-lg"
                  />
                  {passwordErrors.password && (
                    <p className="text-xs text-destructive">{passwordErrors.password.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm" className="text-foreground font-medium">Confirm New Password</Label>
                  <Input
                    id="confirm"
                    type="password"
                    {...registerPassword("confirm_password")}
                    placeholder="••••••••"
                    className="border-border focus:ring-amber-500 py-5 rounded-lg"
                  />
                  {passwordErrors.confirm_password && (
                    <p className="text-xs text-destructive">
                      {passwordErrors.confirm_password.message}
                    </p>
                  )}
                </div>
              </CardContent>
              <CardFooter className="border-t border-border pt-4">
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-amber-600 to-rose-500 hover:from-amber-700 hover:to-rose-600 text-white font-semibold rounded-lg shadow-sm px-6 py-5 ml-auto"
                  disabled={isPasswordLoading}
                >
                  {isPasswordLoading ? "Updating..." : "Update Password"}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>
      </Tabs>
    </div>
  );
}
