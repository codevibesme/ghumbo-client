import { ArrowLeft, ArrowRight, Calendar, Check, ChevronDown, ChevronRight, Clock, Filter, Info, Mail, MapPin, Menu, Minus, Plus, Search, Ticket, TrainFront, TriangleAlert, User, Users, Waves, X } from "lucide-react";

// Archivo width axis: display / h1 / h2 at 68% (condensed), h3 at 72%. Mobile size in brackets.
export const typeScale = [
  { cls: "type-display", name: "display", spec: "132 / 0.86 · 800 · 68% (64)", sample: "Travel more. Plan less." },
  { cls: "type-h1", name: "h1", spec: "84 / 0.88 · 800 · 68% (48)", sample: "You're going" },
  { cls: "type-h2", name: "h2", spec: "56 / 0.9 · 800 · 68% (38)", sample: "Leaving soon" },
  { cls: "type-h3", name: "h3", spec: "28 / 0.98 · 800 · 72% (24)", sample: "Vizag and Araku Valley" },
  { cls: "type-h4", name: "h4", spec: "18 / 1.3 · 700 (17)", sample: "What happens after I pay?" },
  { cls: "type-body-l", name: "body-l", spec: "19 / 1.55 · 400 (17)", sample: "Pick a trip. Pack a bag. We'll handle the rest." },
  { cls: "type-body", name: "body", spec: "16 / 1.55 · 400", sample: "Overnight on the Coromandel, then the Vistadome up to Araku." },
  { cls: "type-small text-muted", name: "small", spec: "14 / 1.45 · 400 · muted", sample: "Taxes included, no booking fee." },
  { cls: "type-label", name: "label", spec: "Archivo 600 · 13 · muted · sentence case", sample: "Next departure" },
  { cls: "type-stub", name: "stub", spec: "Archivo 500 · 13", sample: "From, per person" },
  { cls: "type-data", name: "data", spec: "Plex Mono 500 · 16 / 1.25 (15)", sample: "Sat 09 Jan · 15:10 · GH-09JAN-4821" },
  { cls: "type-price-l", name: "price-l", spec: "40 / 1 · 800 (30)", sample: "₹16,599" },
  { cls: "type-price-m", name: "price-m", spec: "26 / 1 · 800 (22)", sample: "₹10,999" },
  { cls: "type-price-s", name: "price-s", spec: "20 / 1 · 800 (18)", sample: "₹6,499" },
];

export const icons = [
  ["calendar", Calendar], ["users", Users], ["map-pin", MapPin], ["clock", Clock], ["arrow-right", ArrowRight],
  ["arrow-left", ArrowLeft], ["check", Check], ["x", X], ["chevron-down", ChevronDown], ["chevron-right", ChevronRight],
  ["menu", Menu], ["search", Search], ["mail", Mail], ["ticket", Ticket], ["train-front", TrainFront], ["waves", Waves],
  ["filter", Filter], ["info", Info], ["alert", TriangleAlert], ["minus", Minus], ["plus", Plus], ["user", User],
] as const;

/** The rules every screen follows (push reskin, Dec 2026). */
export const rules = [
  ["No outlines", "Cards and panels sit on paper with no border. Form fields are the one exception: a thin border so people can see where to type."],
  ["No caps", "Sentence case everywhere, labels and dates included. The logo is the only lowercase word."],
  ["Red means hurry", "Only for low seats, the hold timer, errors, cancel, and the last stop on a route. Nothing decorative."],
  ["Mono for data", "IBM Plex Mono only for dates, times, prices on the board and booking references."],
  ["One route motif", "Open stops, a 3px line, a red last stop. Only where it means a journey: cards, the pass, itineraries, steps."],
  ["One flip moment", "Split-flap tiles flip once, on the home board. Hold timers use static tiles."],
  ["Seats only when few", "No count above 6. At 6 or fewer: \"Only 3 left. Move fast.\""],
  ["Pills for actions", "Buttons and chips are pills. One primary per view; → only on forward primary actions."],
] as const;
