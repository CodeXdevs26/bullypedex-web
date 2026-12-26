import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { PRIVACY } from "@/lib/mock/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY} current="/privacy" />;
}
