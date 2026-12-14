"use client";
import { useBoard } from "@/context/BoardContext";

export default function SavedPanel() {
  const { items, saved, toggleSave } = useBoard();
  const list = items.filter((i) => saved.includes(i.id));
  return (
    <aside className="panel">
      <h2>Saved Items ({list.length})</h2>
      {list.length === 0 ? (
        <p className="meta">Nothing saved yet. Tap ☆ on a card to bookmark it.</p>
      ) : (
        list.map((i) => (
          <div className="saved-row" key={i.id}>
            <span className="saved-title">{i.title}</span>
            <button className="x" onClick={() => toggleSave(i.id)} aria-label={`Remove ${i.title}`}>✕</button>
          </div>
        ))
      )}
    </aside>
  );
}
