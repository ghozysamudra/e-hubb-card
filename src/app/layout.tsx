import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SettingsProvider } from "@/lib/SettingsContext";
import { SettingsToggle } from "@/components/ui/SettingsToggle";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "e-Hubb Card - Terhubung dengan Pasanganmu",
    description:
        "Permainan kartu digital untuk pasangan suami istri guna membangun percakapan bermakna, hubungan emosional, dan ikatan yang menyenangkan.",
    keywords: [
        "permainan pasangan",
        "pernikahan",
        "komunikasi",
        "kartu",
        "hubungan",
        "Islam",
        "couples game",
        "marriage",
    ],
    authors: [{ name: "e-Hubb" }],
    openGraph: {
        title: "e-Hubb Card - Terhubung dengan Pasanganmu",
        description:
            "Permainan kartu digital untuk pasangan suami istri guna membangun percakapan bermakna.",
        type: "website",
        locale: "id_ID",
    },
    twitter: {
        card: "summary_large_image",
        title: "e-Hubb Card - Terhubung dengan Pasanganmu",
        description: "Permainan kartu digital untuk pasangan suami istri.",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#f7f5f2" },
        { media: "(prefers-color-scheme: dark)", color: "#1f1d1a" },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="id" className={inter.variable} suppressHydrationWarning>
            <body className="min-h-screen bg-background antialiased">
                <SettingsProvider>
                    <SettingsToggle />
                    {children}
                </SettingsProvider>
            </body>
        </html>
    );
}
