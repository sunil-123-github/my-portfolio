import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sunil Kumbhar | Software Engineer | Full Stack Developer",
  description:
    "Sunil Kumbhar is a Software Engineer specializing in building scalable, high-performance web applications using React, Next.js, Node.js, and modern technologies. Explore my projects, skills, and experience.",
  keywords: [
    "Sunil Kumbhar",
    "Software Engineer",
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Web Developer",
    "Software Development",
    "Scalable Web Applications",
    "Portfolio",
  ],
  authors: [
    {
      name: "Sunil Kumbhar",
    },
  ],
  creator: "Sunil Kumbhar",
  openGraph: {
    title: "Sunil Kumbhar | Software Engineer",
    description:
      "Software Engineer building scalable and high-performance web applications with modern technologies.",
    url: "https://your-domain.com",
    siteName: "Sunil Kumbhar Portfolio",
    images: [
      {
        url: "/myphoto.jpg",
        width: 800,
        height: 800,
        alt: "Sunil Kumbhar - Software Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunil Kumbhar | Software Engineer",
    description:
      "Building scalable web applications with React, Next.js, Node.js, and modern engineering practices.",
    images: ["/myphoto.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
