import type { Metadata } from "next";
import { QueryProvider } from "@/providers/query-provider";
import "@/styles/globals.css";
import { Toaster } from "react-hot-toast";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AuthProvider } from "@/providers/AuthContext";
export const metadata: Metadata = {
  title: "Asia Ventures Training and Constructions Dashboard",
  description:
    "Asia Ventures Admin Dashboard – Manage users, content, and system settings for training and construction operations.",
  icons: {
    icon: [
      {
        url: "https://avhrl.com/wp-content/uploads/2017/02/cropped-name4.png?w=32",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "https://avhrl.com/wp-content/uploads/2017/02/cropped-name4.png?w=192",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "https://avhrl.com/wp-content/uploads/2017/02/cropped-name4.png?w=180",
        rel: "apple-touch-icon",
        type: "image/png",
      },
    ],
    apple:
      "https://avhrl.com/wp-content/uploads/2017/02/cropped-name4.png?w=180",
    shortcut:
      "https://avhrl.com/wp-content/uploads/2017/02/cropped-name4.png?w=32",
  },
  openGraph: {
    type: "website",
    title: "Asia Ventures Admin Dashboard",
    description: "Asia Ventures Admin Dashboard",
    url: "https://avhrl.com/",
    siteName: "Asia Ventures Admin Dashboard",
    images: [
      {
        url: "https://i0.wp.com/avhrl.com/wp-content/uploads/2019/09/safety-1-2.jpg?fit=1200%2C900&ssl=1",
        width: 1200,
        height: 900,
        alt: "",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@avhrl",
    site: "@avhrl",
    title: "Asia Ventures Admin Dashboard",
    description: "EMPOWER WORKFORCE SOLUTIONS",
    images: [
      "https://i0.wp.com/avhrl.com/wp-content/uploads/2019/09/safety-1-2.jpg?fit=1200%2C900&ssl=1&w=640",
    ],
  },
  themeColor: "#ffffff",
  viewport: "width=device-width, initial-scale=1",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  other: {
    profile: "http://gmpg.org/xfn/11",
    pingback: "https://avhrl.com/xmlrpc.php",
    generator: "WordPress.com",
    canonical: "https://avhrl.com/",
    shortlink: "https://wp.me/P7Ggkv-32",
    "msapplication-TileImage":
      "https://avhrl.com/wp-content/uploads/2017/02/cropped-name4.png?w=270",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-raleway antialiased">
        <QueryProvider>
          <AuthProvider>
            <main className="">{children}</main>
            <Toaster position="top-right" />
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
