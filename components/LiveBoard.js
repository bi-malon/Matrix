"use client";
import { useEffect, useState } from "react";
import { useBoard } from "@/context/BoardContext";
import { formatTime, STATUS } from "@/lib/data";

export default function LiveBoard() {
  const { items } = useBoard();
  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const tick = () => setClock(new Date().toTimeString().slice(0, 8));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const latest = [...items].sort((a, b) => b.time.localeCompare(a.time)).slice(0, 4);

  return (
    <section className="monitor" aria-label="Live updates">
      <div className="monitor-head">
        <div><small className="live">● LIVE UPDATES</small><div className="monitor-title">Latest on the board</div></div>
        <span className="clock">{clock}</span>
      </div>
      {latest.map((i) => (
        <div className="mrow" key={i.id}>
          <span className="mtime">{formatTime(i.time).slice(5)}</span>
          <span className="mtext">{i.title}</span>
          <span className="mtype">{i.type === "route" ? "Route" : "Notice"}</span>
          <span className={`mstatus ${i.priority.toLowerCase()}`}>{STATUS[i.priority]}</span>
        </div>
      ))}
    </section>
  );
}
