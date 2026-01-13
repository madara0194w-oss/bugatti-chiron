import type { Metadata, Viewport } from "next";
import { Outfit, Cinzel } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/cn";

const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
    display: "swap",
});

const cinzel = Cinzel({
    subsets: ["latin"],
    variable: "--font-cinzel",
    display: "swap",
});

export const metadata: Metadata = {
    title: "BUGATTI CHIRON SUPER SPORT",
    description:
        "Experience the paragon of luxury and performance. The Bugatti Chiron Super Sport.",
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body
                className={cn(
                    "min-h-screen bg-brand-black text-white antialiased",
                    outfit.variable,
                    cinzel.variable
                )}
            >
                {children}
            </body>
        </html>
    );
}
