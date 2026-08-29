import {Red_Hat_Mono} from "next/font/google";
import "./globals.css";
import {Main} from '@/components/Main/Main';
import { Analytics } from '@vercel/analytics/next';

const siteUrl = 'https://doradocodes.com';

export const metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: "Dora Do — Design Engineer",
        template: "%s | Dora Do",
    },
    description: "Dora Do is a Creative Technologist, artist, and educator based in Brooklyn, NY. Full-stack engineer and designer rooted in education and thoughtful experiences.",
    keywords: ["Dora Do", "design engineer", "creative technologist", "full-stack engineer", "interactive media", "Brooklyn", "portfolio", "software engineer", "artist"],
    authors: [{ name: "Dora Do", url: siteUrl }],
    creator: "Dora Do",
    robots: { index: true, follow: true },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: siteUrl,
        siteName: "Dora Do",
        title: "Dora Do — Design Engineer",
        description: "Creative Technologist, artist, and educator based in Brooklyn, NY. Full-stack engineer and designer rooted in education and thoughtful experiences.",
        images: [{ url: "/doradocodes_logo_v2.png", width: 1200, height: 630, alt: "Dora Do" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Dora Do — Design Engineer",
        description: "Creative Technologist, artist, and educator based in Brooklyn, NY.",
        images: ["/doradocodes_logo_v2.png"],
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dora Do",
    url: siteUrl,
    jobTitle: "Design Engineer",
    description: "Creative Technologist, artist, and educator based in Brooklyn, NY.",
    sameAs: [
        "https://www.instagram.com/doraymee/",
        "https://www.linkedin.com/in/dorathiendo/",
    ],
    alumniOf: [
        { "@type": "CollegeOrUniversity", name: "San Jose State University" },
        { "@type": "CollegeOrUniversity", name: "New York University" },
    ],
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
        <body>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <Main>
                {children}
            </Main>
            <Analytics />
        </body>
        </html>
    );
}
