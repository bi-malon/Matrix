"use client";
import { useState } from "react";
import { useBoard } from "@/context/BoardContext";
import { NOTICE_CATS, ROUTE_CATS, PRIORITIES } from "@/lib/data";

const EMPTY = { title: "", category: "", location: "", contact: "", description: "", priority: "Medium" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^(\+251|0)?[79]\d{8}$/;

function validate(v) {
  const e = {};
  const title = v.title.trim(), loc = v.location.trim(), contact = v.contact.trim(), desc = v.description.trim();
  if (!title) e.title = "Title is required.";
  else if (title.length < 3 || title.length > 60) e.title = "Title must be 3–60 characters.";
  if (!v.category) e.category = "Please choose a category.";
  if (!loc) e.location = "Location or route is required.";
  else if (loc.length < 2 || loc.length > 40) e.location = "Must be 2–40 characters.";
  if (!contact) e.contact = "Enter an email or phone number.";
  else if (!EMAIL.test(contact) && !PHONE.test(contact.replace(/[\s-]/g, "")))
    e.contact = "Use a valid email or phone (e.g. 0911223344).";
  if (!desc) e.description = "Description is required.";
  else if (desc.length < 10 || desc.length > 300) e.description = "Description must be 10–300 characters.";
  return e;
}

export default function SubmitPage() {
  const { addItem } = useBoard();
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);

  const change = (e) => {
    const next = { ...v, [e.target.name]: e.target.value };
    setV(next);
    setDone(false);
    if (tried) setErrors(validate(next));
  };

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    addItem({
      id: "u" + Date.now(),
      type: ROUTE_CATS.includes(v.category) ? "route" : "notice",
      title: v.title.trim(),
      category: v.category,
      location: v.location.trim(),
      priority: v.priority,
      description: v.description.trim(),
      time: new Date().toISOString(),
      // contact is validated but intentionally NOT stored or shown (privacy)
    });
    setV(EMPTY); setTried(false); setErrors({}); setDone(true);
  };

  const reset = () => { setV(EMPTY); setErrors({}); setTried(false); setDone(false); };

  const err = (n) => errors[n] && <span id={`${n}-err`} className="error" role="alert">{errors[n]}</span>;
  const aria = (n) => ({ "aria-invalid": !!errors[n], "aria-describedby": errors[n] ? `${n}-err` : undefined });

  return (
    <section>
      <h1>Submit a Notice or Route Alert</h1>
      {done && <p className="success" role="status">✅ubmitted! It now appears in the list.</p>}
      <form onSubmit={submit} noValidate className="form">
        <label htmlFor="title">Title</label>
        <input id="location" name="location" value={v.location} onChange={change} maxLength={40} {...aria("location")} />
        {err("title")}

        <label htmlFor="category">Category</label>
        <select id="category" name="category" value={v.category} onChange={change} {...aria("category")}>
          <option value="">Select…</option>
          <optgroup label="Notices">{NOTICE_CATS.map((c) => <option key={c}>{c}</option>)}</optgroup>
          <optgroup label="Routes & Alerts">{ROUTE_CATS.map((c) => <option key={c}>{c}</option>)}</optgroup>
        </select>
        {err("category")}

        <label htmlFor="priority">Priority</label>
        <select id="priority" name="priority" value={v.priority} onChange={change}>
          {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </select>

        <label htmlFor="location">Location / Route</label>
        <input id="location" name="location" value={v.location} onChange={change} maxLength={60} {...aria("location")} />
        {err("location")}

        <label htmlFor="contact">Contact (email or phone)</label>
        <input id="contact" name="contact" value={v.contact} onChange={change} inputMode="email" autoComplete="email" maxLength={60} {...aria("contact")} />
        {err("contact")}

        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows={4} value={v.description} onChange={change} maxLength={300} {...aria("description")} />
        {err("description")}

        <div className="actions">
          <button type="submit" className="primary">Submit</button>
          <button type="button" onClick={reset}>Reset</button>
        </div>
      </form>
    </section>
  );
}
