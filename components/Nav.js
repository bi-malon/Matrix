"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBoard } from "@/context/BoardContext";

const LINKS = [
  { href: "/", label: "Notices" },
  { href: "/routes", label: "Routes & Alerts" },
  { href: "/submit", label: "+ Submit" },
];

export default function Nav() {
  const path = usePathname();
  const { saved, q, setQ, theme, toggleTheme } = useBoard();
  return (
    <header className="topbar">
      <div className="topbar-row">
        <strong className="brand">Sheger Board</strong>
        {path !== "/submit" && (
          <input type="search" className="search" placeholder="Search title, place, route…" aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} />
        )}
        <button className="ghost" onClick={toggleTheme}>{theme === "dark" ? "Light Mode" : "Dark Mode"}</button>
      </div>
      <nav className="chips">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={`chip ${path === l.href ? "active" : ""}`}>{l.label}</Link>
        ))}
        <span className="chip saved-chip" title="Saved items">★ Saved: {saved.length}</span>
      </nav>
    </header>
  );
}
