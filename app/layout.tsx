import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { siteUrl, siteTitle, siteDescription } from "@/data/site";
import { profile } from "@/data/resume";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});
const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Sanchayan Das" },
  description: siteDescription,
  applicationName: "Sanchayan Das Portfolio",
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "Sanchayan Das",
    "Engineering Lead Kolkata",
    "Next.js Engineering Lead",
    "Next.js developer India",
    "React developer Kolkata",
    "full-stack developer India",
    "headless CMS developer",
    "headless CMS migration",
    "Sitecore XM Cloud migration",
    "Optimizely SaaS CMS",
    "TypeScript",
    "Node.js",
    "GraphQL",
    "software engineering leadership",
    "React JS developer",
    "React.js developer",
    "MERN stack developer",
    "Sitecore developer",
    "Sitecore XM Cloud developer",
    "Optimizely developer",
    "SaaS CMS developer",
    "TypeScript developer",
    "Next.js developer",
    "software developer Kolkata",
  ],
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    siteName: "Sanchayan Das",
    title: siteTitle,
    description: siteDescription,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1026",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    url: `${siteUrl}/`,
    jobTitle: "Engineering Lead",
    description: siteDescription,
    email: `mailto:${profile.email}`,
    worksFor: { "@type": "Organization", name: "Persistent Systems" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "KIIT University" },
    sameAs: [profile.linkedin],
    knowsAbout: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "GraphQL",
      "MERN stack development",
      "Sitecore XM Cloud development and migration",
      "Optimizely SaaS CMS development and migration",
      "Headless CMS",
      "AWS",
      "Full-stack development",
      "Software engineering leadership",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
