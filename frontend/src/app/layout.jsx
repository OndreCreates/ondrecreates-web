import "./globals.css";
import Navbar from "@/components/common/navbar";
import Footer from "@/components/common/footer";

export const metadata = {
  title: "OndreCreates",
  description: "Osobní portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
