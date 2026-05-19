"use client";

import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";

export default function ForgotPage() {
  return (
    <AuthCard
      title="Forgot password"
      subtitle="We’ll send a magic reset link to your inbox."
      fields={[
        { label: "Email", type: "email", placeholder: "you@studio.com" },
      ]}
      cta="Send reset link"
      social={false}
      footer={
        <>
          Remembered it?{' '}
          <Link href="/login" className="text-primary hover:underline">
            Log in
          </Link>
        </>
      }
    />
  );
}

