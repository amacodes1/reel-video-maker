"use client";

import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";

export default function SignupPage() {
  return (
    <AuthCard
      title="Create your studio"
      subtitle="Start shipping cinematic shorts in minutes."
      fields={[
        { label: "Full name", type: "text", placeholder: "Mira Chen" },
        { label: "Email", type: "email", placeholder: "you@studio.com" },
        { label: "Password", type: "password", placeholder: "Min 8 characters" },
      ]}
      cta="Create account"
      isSignup
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:underline">
            Log in
          </Link>
        </>
      }
    />
  );
}

