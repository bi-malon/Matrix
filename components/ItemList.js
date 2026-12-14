"use client";
import { useState } from "react";
import { useBoard } from "@/context/BoardContext";
import { PRIORITIES } from "@/lib/data";
import ItemCard from "./ItemCard";
import LiveBoard from "./LiveBoard";
import SavedPanel from "./SavedPanel";

export default function ItemList({ type, categories, heading }) {
  const { items, q } = useBoard();
  const [cat, setCat] = useState("All");
  const [pri, setPri] = useState("All");

  const query = q.trim().toLowerCase();
  const shown = items.filter(
    (i) =>
      i.type === type &&
      (cat === "All" || i.category === cat) &&
      (pri === "All" || i.priority === pri) &&
      `${i.title} ${i.location} ${i.description}`.toLowerCase().includes(query)
  );

  return (
    <>
      <LiveBoard />
      <div className="split">
        <section>
          <h1>{heading}</h1>
          <div className="filters">
            {["All", ...categories].map((c) => (
              <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)} aria-pressed={cat === c}>{c}</button>
            ))}
            <select aria-label="Priority" value={pri} onChange={(e) => setPri(e.target.value)}>
              <option value="All">All priorities</option>
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          {shown.length === 0 ? (
            <p className="empty">🔍 No items match your search or filters.</p>
          ) : (
            <div className="grid">{shown.map((i) => <ItemCard key={i.id} item={i} />)}</div>
          )}
        </section>
        <SavedPanel />
      </div>
    </>
  );
}
