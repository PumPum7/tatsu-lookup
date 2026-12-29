import React from "react";
import type { Metadata } from "next";
import Header from "@components/Header";
import "../styles/global.css";

export const metadata: Metadata = {
    title: "Tatsu Lookup",
    description:
        "Check out other users tatsu profile without using any commands!",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <Header />
                <main className="mx-auto max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-10 lg:py-12">
                    {children}
                </main>
            </body>
        </html>
    );
}
