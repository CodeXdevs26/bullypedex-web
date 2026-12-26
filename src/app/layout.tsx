import type { Metadata } from "next";
import {
  Antonio,
  Black_Ops_One,
  Inter,
  Plus_Jakarta_Sans,
  Poppins,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { SessionProvider } from "@/lib/session";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta-family",
});
// Figma admin auth cards (44627:1373 etc.) are set in Poppins 400/500.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-poppins-family",
});
const antonio = Antonio({
  subsets: ["latin"],
  variable: "--font-antonio-family",
});

// Display face of bullypedex.com, used for the website's main headings (single weight).
const blackOps = Black_Ops_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-blackops-family",
});

export const metadata: Metadata = {
  title: {
    default: "Bully Pedex — Register Your Dog. Preserve Their Legacy.",
    template: "%s · Bully Pedex",
  },
  description:
    "Register, verify and discover pedigrees with a permanent digital record built for responsible breeders and dog owners worldwide.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        inter.variable,
        jakarta.variable,
        antonio.variable,
        poppins.variable,
        blackOps.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <SessionProvider>{children}</SessionProvider>
        <Toaster />
      </body>
    </html>
  );
}
