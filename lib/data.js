export const NOTICE_CATS = ["Community", "Health", "Utilities", "Events"];
export const ROUTE_CATS = ["Delay", "Closure", "Detour", "Info"];
export const PRIORITIES = ["High", "Medium", "Low"];

export const SEED = [
  { id: "n1", type: "notice", title: "Water interruption this Saturday", category: "Utilities", location: "Bole Bulbula", time: "2026-12-12T08:00:00Z", priority: "High", description: "Water will be off from 8am to 4pm for pipe maintenance. Please store water in advance." },
  { id: "n2", type: "notice", title: "Free blood pressure checks", category: "Health", location: "Gerji Health Center", time: "2026-12-10T09:30:00Z", priority: "Medium", description: "Volunteer nurses will offer free checks every Tuesday morning." },
  { id: "n3", type: "notice", title: "Neighborhood clean-up day", category: "Community", location: "Bole Sub-city, Woreda 14", time: "2026-12-09T07:00:00Z", priority: "Low", description: "Bring gloves and bags. Refreshments provided after the clean-up." },
  { id: "n4", type: "notice", title: "Youth tech meetup", category: "Events", location: "Megenagna Community Hall", time: "2026-12-08T14:00:00Z", priority: "Low", description: "Open meetup for young developers. Short talks and networking." },
  { id: "r1", type: "route", title: "Route 41 delayed by 20 minutes", category: "Delay", location: "Route 41 · Megenagna – Piassa", time: "2026-12-14T06:45:00Z", priority: "Medium", description: "Heavy traffic near Mexico Square is slowing buses." },
  { id: "r2", type: "route", title: "Bole Road lane closed", category: "Closure", location: "Route 12 · Bole – Meskel Square", time: "2026-12-13T10:15:00Z", priority: "High", description: "One lane closed for road works until Friday." },
  { id: "r3", type: "route", title: "Detour via Kazanchis", category: "Detour", location: "Route 25 · Ayat – Piassa", time: "2026-12-12T12:00:00Z", priority: "Medium", description: "Buses will detour through Kazanchis because of a street event." },
  { id: "r4", type: "route", title: "New early bus at 5:30am", category: "Info", location: "Route 7 · Gerji – Mercato", time: "2026-12-11T05:00:00Z", priority: "Low", description: "An extra early bus now runs on weekdays." },
];

// Same output on server and client (avoids hydration mismatch)
export const formatTime = (iso) => iso.slice(0, 16).replace("T", " ");

export const ICONS = { Community: "🏘️", Health: "🩺", Utilities: "💧", Events: "🎉", Delay: "⏱️", Closure: "🚧", Detour: "↪️", Info: "ℹ️" };
export const STATUS = { High: "URGENT", Medium: "ACTIVE", Low: "INFO" };
