import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { TERMS } from "@/lib/mock/site";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function TermsPage() {
  return <LegalPage doc={TERMS} current="/terms" />;
}
