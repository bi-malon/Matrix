"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { SEED } from "@/lib/data";

const BoardContext = createContext(null);

function load(key) {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function BoardProvider({ children }) {
  const [saved, setSaved] = useState([]);
  const [submitted, setSubmitted] = useState([]);
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    setSaved(load("saved"));
    setSubmitted(load("submitted"));
    try { setTheme(localStorage.getItem("theme") === "light" ? "light" : "dark"); } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("theme", next); } catch {}
  };

  const toggleSave = (id) => {
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    setSaved(next);
    save("saved", next);
  };

  const addItem = (item) => {
    const next = [item, ...submitted];
    setSubmitted(next);
    save("submitted", next);
  };

  const items = [...submitted, ...SEED];

  return (
    <BoardContext.Provider value={{ items, saved, toggleSave, addItem, q, setQ, theme, toggleTheme }}>
      {children}
    </BoardContext.Provider>
  );
}

export const useBoard = () => useContext(BoardContext);
