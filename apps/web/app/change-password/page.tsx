"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, LogOut, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getDashboardPathForRole, useAuth } from "@/hooks/use-auth";
import { apiFetch } from "@/lib/api";

export default function ChangePasswordPage() {
  const { user, loading, refreshUser, logout } = useAuth();
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/student/login");
    }
  }, [loading, user, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    setSubmitting(true);
    try {
      await apiFetch("/auth/change-password", {
        method: "POST",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      toast.success("Password updated. Welcome to AVGOVA LMS!");
      await refreshUser();
      router.push(user ? getDashboardPathForRole(user.role) : "/student");
    } catch (err: any) {
      toast.error(err.message || "Failed to update password");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-navy via-slate-900 to-blue-950 p-4 text-sm text-slate-200">
        Loading account security check...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-navy via-slate-900 to-blue-950 p-4">
      <Card className="w-full max-w-md border-white/10 shadow-2xl">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto">
            <BrandLogo href="/" />
          </div>
          <div className="flex justify-center">
            <Badge variant="cyan" className="gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              SECURITY REQUIRED
            </Badge>
          </div>
          <CardTitle className="text-2xl">Set Your Password</CardTitle>
          <CardDescription>
            {user
              ? `Hi ${user.fullName} — for your security you must replace your temporary password before continuing.`
              : "For your security you must set a new password before continuing."}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Temporary / Current Password</label>
              <Input
                type="password"
                required
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter your temporary password"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">New Password</label>
              <Input
                type="password"
                required
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Min 8 chars, upper, lower & number"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Confirm New Password</label>
              <Input
                type="password"
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat new password"
              />
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={submitting}>
              <KeyRound className="h-4 w-4" />
              {submitting ? "Updating..." : "Set Password & Continue"}
            </Button>
          </form>

          <button
            type="button"
            onClick={() => logout()}
            className="mt-4 flex w-full items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-foreground hover:underline"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out and use a different account
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
