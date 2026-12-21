import "./globals.css";
import { BoardProvider } from "@/context/BoardContext";
import Nav from "@/components/Nav";

export const metadata = {
  title: "Sheger Board · Community & Transit Noticeboard",
  description: "Browse community notices and transit route alerts, save the ones you need, and submit your own.",
  openGraph: {
    title: "Sheger Board",
    description: "Community notices and transit route alerts for Addis Ababa.",
    type: "website",
  },
};


export const viewport = {
  themeColor: "#0b1226",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <BoardProvider>
          <Nav />
          <main>{children}</main>
          <footer className="footer">Sheger Board — Community & Transit Noticeboard · </footer>
        </BoardProvider>
      </body>
    </html>
  );
}
