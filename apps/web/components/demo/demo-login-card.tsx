"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, Eye, EyeOff, GraduationCap, KeyRound, LogIn } from "lucide-react";
import { toast } from "sonner";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DEMO_CREDENTIALS } from "@/lib/demo/demoCredentials";
import { loginDemo } from "@/lib/demo/demoAuth";

export function DemoLoginCard() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  function copyCredentials(courseName: string, user: string, pass: string) {
    navigator.clipboard
      .writeText(`Username: ${user}\nPassword: ${pass}`)
      .then(() => {
        setCopiedKey(courseName);
        toast.success(`Copied credentials for ${courseName}`);
        setTimeout(() => setCopiedKey((k) => (k === courseName ? null : k)), 2000);
      })
      .catch(() => toast.error("Copy failed"));
  }

  function fillCredentials(user: string, pass: string) {
    setUsername(user);
    setPassword(pass);
    setError(null);
  }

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
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-brand-navy via-slate-900 to-blue-950 p-4">
      <Card className="w-full max-w-lg border-white/10 shadow-2xl">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto">
            <BrandLogo href="/" />
          </div>
          <div className="flex justify-center">
            <Badge variant="cyan" className="gap-1.5">
              <GraduationCap className="h-3.5 w-3.5" />
              DEMO LMS
            </Badge>
          </div>
          <CardTitle className="text-2xl">Student Demo Sign In</CardTitle>
          <CardDescription>
            Sign in with a course demo account to access your course dashboard.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">Username</label>
              <Input
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. student.fsd"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter demo password"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error ? (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                {error}
              </p>
            ) : null}

            <Button type="submit" className="w-full" size="lg" disabled={submitting}>
              <LogIn className="h-4 w-4" />
              {submitting ? "Signing in..." : "Sign In to Demo Course"}
            </Button>
          </form>

          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
            <p className="mb-1 flex items-center gap-1.5 font-semibold">
              <KeyRound className="h-3.5 w-3.5" /> Demo Credentials — public demo accounts, not real users
            </p>
            <div className="max-h-56 space-y-1 overflow-y-auto">
              {DEMO_CREDENTIALS.map((c) => (
                <div
                  key={c.courseId}
                  className="flex items-center justify-between gap-2 rounded-md bg-white/60 px-2 py-1 dark:bg-black/20"
                >
                  <button
                    type="button"
                    onClick={() => fillCredentials(c.username, c.password)}
                    className="min-w-0 flex-1 text-left hover:underline"
                    title="Click to fill"
                  >
                    <span className="font-semibold">{c.courseName}</span>
                    <span className="ml-2 font-mono text-[11px] text-muted-foreground">
                      {c.username} / {c.password}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyCredentials(c.courseName, c.username, c.password)}
                    className="shrink-0 rounded p-1 text-muted-foreground hover:text-foreground"
                    aria-label={`Copy credentials for ${c.courseName}`}
                  >
                    {copiedKey === c.courseName ? (
                      <Check className="h-3.5 w-3.5 text-green-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
