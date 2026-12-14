import "./globals.css";
import { BoardProvider } from "@/context/BoardContext";
import Nav from "@/components/Nav";

export const metadata = { title: "Sheger Board · Community & Transit Noticeboard" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <BoardProvider>
          <Nav />
          <main>{children}</main>
          <footer className="footer">Sheger Board — Community & Transit Noticeboard · Built by Binyam Kiros</footer>
        </BoardProvider>
      </body>
    </html>
  );
}
