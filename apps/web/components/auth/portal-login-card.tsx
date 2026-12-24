
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  GraduationCap,
  LogIn,
  ShieldCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import type { UserRole } from "@avigenx/shared";

import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getDashboardPathForRole, useAuth } from "@/hooks/use-auth";

const PORTAL_META: Record<
  UserRole,
  {
    title: string;
    subtitle: string;
    badge: string;
    icon: typeof GraduationCap;
  }
> = {
  STUDENT: {
    title: "Student Portal Sign In",
    subtitle:
      "Sign in to access your enrolled courses, live classes, quizzes, and certificates.",
    badge: "STUDENT LMS",
    icon: GraduationCap,
  },

  MENTOR: {
    title: "Mentor Faculty Sign In",
    subtitle:
      "Sign in to build courses, host live classes, grade assignments, and chat with students.",
    badge: "MENTOR PORTAL",
    icon: Users,
  },

  ADMIN: {
    title: "Administrator Sign In",
    subtitle:
      "Sign in to manage mentors, approve courses, monitor payments, and govern AVGOVA LMS.",
    badge: "ADMIN PORTAL",
    icon: ShieldCheck,
  },
};

export function PortalLoginCard({
  expectedRole,
}: {
  expectedRole: UserRole;
}) {
  const { login, clearSession } = useAuth();

  const router = useRouter();
  const searchParams = useSearchParams();

  const nextUrl = searchParams.get("next");

  const safeNext =
    nextUrl &&
    nextUrl.startsWith("/") &&
    !nextUrl.startsWith("//")
      ? nextUrl
      : null;

  const meta = PORTAL_META[expectedRole];
  const Icon = meta.icon;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (submitting) return;

    setSubmitting(true);

    try {
      const user = await login(email.trim(), password);

      if (user.role !== expectedRole) {
        clearSession();

        const correctMeta = PORTAL_META[user.role];

        toast.error(
          `This is a ${user.role} account. Please sign in on the ${correctMeta.title}.`
        );

        return;
      }

      toast.success(`Welcome back, ${user.fullName}`);

      router.push(
        safeNext || getDashboardPathForRole(user.role)
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Invalid email or password";

      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-navy via-slate-900 to-blue-950 p-4">

      <Card className="w-full max-w-md border-white/10 shadow-2xl">

        {/* Header */}
        <CardHeader className="space-y-3 text-center">

          <div className="mx-auto">
            <BrandLogo href="/" />
          </div>

          <div className="flex justify-center">
            <Badge variant="cyan" className="gap-1.5">
              <Icon className="h-3.5 w-3.5" />
              {meta.badge}
            </Badge>
          </div>

          <CardTitle className="text-2xl">
            {meta.title}
          </CardTitle>

          <CardDescription>
            {meta.subtitle}
          </CardDescription>

        </CardHeader>

        {/* Login Form */}
        <CardContent>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Email Address
              </label>

              <Input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="block text-xs font-semibold">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-brand-blue hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <Input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={submitting}
            >
              <LogIn className="h-4 w-4" />

              {submitting
                ? "Signing in..."
                : `Sign In to ${expectedRole} Portal`}
            </Button>

          </form>

          {/* Registration Link */}
          {expectedRole !== "ADMIN" && (
            <p className="mt-5 text-center text-sm text-muted-foreground">
              New here?{" "}

              <Link
                href={
                  expectedRole === "MENTOR"
                    ? "/register?role=MENTOR"
                    : "/register"
                }
                className="font-semibold text-brand-blue hover:underline"
              >
                {expectedRole === "MENTOR"
                  ? "Apply as a Mentor"
                  : "Create Student Account"}
              </Link>
            </p>
          )}

          {/* Footer Navigation */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 border-t border-border pt-4 text-xs text-muted-foreground">

            <Link
              href="/"
              className="hover:text-foreground hover:underline"
            >
              Home
            </Link>

            <span>·</span>

            <Link
              href="/student/login"
              className="hover:text-foreground hover:underline"
            >
              Student
            </Link>

            <span>·</span>

            <Link
              href="/mentor/login"
              className="hover:text-foreground hover:underline"
            >
              Mentor
            </Link>

            <span>·</span>

            <Link
              href="/admin/login"
              className="hover:text-foreground hover:underline"
            >
              Admin
            </Link>

          </div>

        </CardContent>

      </Card>

    </div>
  );
}
