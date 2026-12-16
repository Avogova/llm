"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Award,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  Lock,
  LogIn,
  TrendingUp,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginDemo } from "@/lib/demo/demoAuth";

const FEATURES = [
  {
    icon: GraduationCap,
    title: "Learn from Industry Experts",
    description: "Courses designed and taught by working professionals.",
  },
  {
    icon: TrendingUp,
    title: "Track Your Learning Progress",
    description: "Monitor lessons, completions and achievements in one place.",
  },
  {
    icon: Award,
    title: "Build Career-Ready Skills",
    description: "Hands-on projects and certificates that get you hired.",
  },
];

export function DemoLoginCard() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    if (!username.trim() || !password) {
      setError("Please enter both username and password.");
      return;
    }
    setSubmitting(true);
    const result = loginDemo(username, password);
    setSubmitting(false);
    if (!result.ok || !result.session) {
      setError(result.error || "Invalid credentials");
      return;
    }
    toast.success(`Welcome to ${result.session.courseName}`);
    router.push(`/demo/course?course=${result.session.courseId}`);
  }

  return (
    <div className="flex min-h-screen bg-[#F4F8FC] font-sans">
      {/* Left branding panel — desktop only */}
      <aside className="relative hidden w-[46%] flex-col justify-between overflow-hidden bg-[#102A43] p-10 text-white lg:flex xl:p-14">
        {/* Decorative shapes */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#087EA4]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-[#22B8CF]/20 blur-3xl" />
        <div className="pointer-events-none absolute right-16 top-1/3 h-40 w-40 rounded-3xl border border-white/10 rotate-12" />
        <div className="pointer-events-none absolute bottom-24 right-10 h-24 w-24 rounded-full border border-[#22B8CF]/30" />

        <div className="relative">
          <BrandLogo href="/" darkText />
        </div>

        <div className="relative max-w-md space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
              Your Learning Journey{" "}
              <span className="text-[#22B8CF]">Starts Here</span>
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              Access your courses, track your progress, and build the skills for
              your future.
            </p>
          </div>

          <ul className="space-y-5">
            {FEATURES.map((f) => (
              <li key={f.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <f.icon className="h-5 w-5 text-[#22B8CF]" />
                </div>
                <div>
                  <p className="font-semibold text-white">{f.title}</p>
                  <p className="mt-0.5 text-sm text-slate-300">{f.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-slate-400">
          © {new Date().getFullYear()} AVGOVA SOLUTIONS PRIVATE LIMITED. All rights reserved.
        </p>
      </aside>

      {/* Right form panel */}
      <main className="relative flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-8">
        {/* Compact mobile branding */}
        <div className="mb-8 lg:hidden">
          <BrandLogo href="/" />
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102A43] shadow-lg">
              <GraduationCap className="h-7 w-7 text-[#22B8CF]" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087EA4]">
              Student Portal
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#172B4D]">
              Welcome Back
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Sign in to continue your learning journey.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="login-username"
                  className="mb-1.5 block text-sm font-semibold text-[#172B4D]"
                >
                  Username
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="login-username"
                    type="text"
                    required
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    className="h-12 rounded-xl border-slate-200 bg-[#F4F8FC] pl-10 text-[#172B4D] placeholder:text-slate-400 focus-visible:ring-[#087EA4]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-sm font-semibold text-[#172B4D]"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-12 rounded-xl border-slate-200 bg-[#F4F8FC] pl-10 pr-11 text-[#172B4D] placeholder:text-slate-400 focus-visible:ring-[#087EA4]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:text-[#087EA4]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-[#087EA4]"
                  />
                  Remember me
                </label>
              </div>

              {error ? (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {error}
                </p>
              ) : null}

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="h-12 w-full rounded-xl bg-[#087EA4] text-base font-semibold text-white shadow-lg shadow-[#087EA4]/25 transition-all hover:bg-[#0a6d8f] hover:shadow-xl hover:shadow-[#087EA4]/30 disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4" />
                    Sign In
                  </>
                )}
              </Button>
            </div>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} AVGOVA SOLUTIONS PRIVATE LIMITED. All rights reserved.
          </p>
        </div>
      </main>
    </div>
  );
}
