"use client";

import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to your studio."
      fields={[
        { label: "Email", type: "email", placeholder: "you@studio.com" },
        { label: "Password", type: "password", placeholder: "********" },
      ]}
      cta="Log in"
      footer={
        <>
          No account?{' '}
          <Link href="/signup" className="text-primary hover:underline">
            Create one
          </Link>{' '}
          |{' '}
          <Link href="/forgot" className="text-primary hover:underline">
            Forgot password?
          </Link>
        </>
      }
    />
  );
}


