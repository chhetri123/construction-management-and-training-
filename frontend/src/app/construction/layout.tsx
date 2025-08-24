import "@/styles/globals.css";
import Header from "@/components/layouts/construction/Header";
import Footer from "@/components/layouts/construction/Footer";
import { QueryProvider } from "@/providers/query-provider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <QueryProvider>
        <Header />
        <main>{children}</main>
        <Footer />
      </QueryProvider>
    </>
  );
}
