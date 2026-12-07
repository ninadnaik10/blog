import "./globals.css";
import NavBar from "../components/NavBar";
import Footer from "@/components/Footer";
import { PAGE_DESCRIPTION, PAGE_TITLE, PERSON_ID, SITE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  authors: [{ name: "Ninad Naik", url: "https://ninadnaik.me" }],
  alternates: {
    canonical: SITE,
    types: { "text/plain": "/llms.txt" },
  },
  icons: {
    icon: "/logo.ico",
    apple: "/logo.ico",
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: SITE,
    siteName: "Ninad Naik",
    type: "website",
    images: [
      {
        url: "/blog_logo.png",
        width: 2880,
        height: 1670,
        alt: "Ninad Naik essays and notes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/blog_logo.png"],
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Ninad Naik",
      url: "https://ninadnaik.me/",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Ninad Naik essays and notes",
      description: PAGE_DESCRIPTION,
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Blog",
      "@id": `${SITE}/#blog`,
      url: `${SITE}/`,
      name: "Ninad Naik essays and notes",
      description: PAGE_DESCRIPTION,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="/llms.txt" rel="describedby" type="text/plain" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
