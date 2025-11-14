import {Red_Hat_Mono} from "next/font/google";
import "./globals.css";
import styles from "./page.module.css";
import {Main} from '@/components/Main/Main';
import { Analytics } from '@vercel/analytics/next';


const font = Red_Hat_Mono({subsets: ["latin"]});

export const metadata = {
    title: "Dora Do - Design / Engineering",
    description: "Dora Do is a design technologist based in New York City. She is passionate about creating interactive experiences that are both engaging and accessible.",
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
        <body className={font.className}>
            <Main>
                {children}
            </Main>
            <Analytics />
        </body>
        </html>
    );
}
