import React, { Suspense } from "react";
import { DemoLoginCard } from "@/components/demo/demo-login-card";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-brand-navy text-white">
          Loading...
        </div>
      }
    >
      <DemoLoginCard />
    </Suspense>
  );
}
