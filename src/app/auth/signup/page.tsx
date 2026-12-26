import type { Metadata } from "next";
import { SignUpForm } from "@/components/site/auth/signup-form";

export const metadata: Metadata = { title: "Create Account" };

export default function SignUpPage() {
  return <SignUpForm />;
}
