"use client";
import { useBoard } from "@/context/BoardContext";
import { formatTime, ICONS } from "@/lib/data";

export default function ItemCard({ item }) {
  const { saved, toggleSave } = useBoard();
  const isSaved = saved.includes(item.id);
  // React escapes all text below, so user input is never rendered as HTML.
  return (
    <article className="card">
      <div className={`banner cat-${item.category.toLowerCase()}`}>
        <span className="banner-icon" aria-hidden="true">{ICONS[item.category]}</span>
        <span className="pill">{item.category}</span>
        <span className={`pill prio ${item.priority.toLowerCase()}`}>● {item.priority}</span>
      </div>
      <div className="card-body">
        <h3>{item.title}</h3>
        <p className="route">📍 {item.location}</p>
        <p className="desc">{item.description}</p>
        <div className="card-foot">
          <span className="meta">🕒 {formatTime(item.time)}</span>
          <button className={`save ${isSaved ? "on" : ""}`} onClick={() => toggleSave(item.id)} aria-pressed={isSaved}>
            {isSaved ? "★ Saved" : "+ Save"}
          </button>
        </div>
      </div>
    </article>
  );
}
