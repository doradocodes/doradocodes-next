import {Red_Hat_Mono} from "next/font/google";
import "./globals.css";
import {Main} from '@/components/Main/Main';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
    title: "Dora Do - Design Engineer",
    description: "Dora Do is a full-stack software engineer, designer, educator, and artist rooted in education and thoughtful experiences.",
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
        <body>
            <Main>
                {children}
            </Main>
            <Analytics />
        </body>
        </html>
    );
}
