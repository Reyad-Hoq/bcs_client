import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Inter,
  Galada,
  Tiro_Bangla,
  Noto_Sans_Bengali,
  Hind_Siliguri,
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const galada = Galada({
  weight: "400",
  variable: "--font-galada",
  subsets: ["latin", "bengali"],
});

const tiroBangla = Tiro_Bangla({
  weight: "400",
  variable: "--font-tiro-bangla",
  subsets: ["latin", "bengali"],
});

const notoSansBengali = Noto_Sans_Bengali({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans-bengali",
  subsets: ["latin", "bengali"],
});

const hindSiliguri = Hind_Siliguri({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  subsets: ["latin", "bengali"],
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "অন্বেষা | BCS Preparation",
  description:
    "অন্বেষা is a BCS preparation platform that provides mock MCQ tests, last year's questions, subject-wise practice, and result tracking to help candidates excel in the BCS & Govt. Job examination.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-2.png", type: "image/png", sizes: "96x96" },
    ],
    shortcut: "/logo-2.png",
    apple: "/logo-2.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
        galada.variable,
        tiroBangla.variable,
        notoSansBengali.variable,
        hindSiliguri.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main>{children}</main>
          <Toaster position="top-center" theme="dark" />
        </ThemeProvider>
      </body>
    </html>
  );
}
