import type { BoardRow, Departure, TourSummary } from "@/features/tours/types";

// Sample content for the /design-system showcase only: live 2027 trips from the
// backend seeds (photos are the seeds' Wikimedia Commons images; credits live there).
// Dates in sentence case, as the site shows them.

const cdn = "https://cdn.ghumbo.com/catalog";

export const tours = {
  vizag: {
    href: "/trips/vizag-araku-valley",
    title: "Vizag and Araku Valley",
    route: "Howrah → Vizag · 5D / 4N",
    blurb: "Overnight on the Coromandel, a day in Vizag, then the Vistadome up to Araku and Borra Caves.",
    image: { src: `${cdn}/trips/vizag-araku-valley/01-araku-from-above.jpg`, alt: "Araku Valley from above" },
    nextDeparture: "Sat 09 Jan",
    seatsLeft: 9,
    price: 16599,
    pick: true,
    stops: ["Howrah", "Vizag", "Araku Valley", "Borra Caves"],
  },
  kolkata: {
    href: "/trips/kolkata-city-weekend",
    title: "Kolkata in a Weekend",
    route: "Kolkata · 2D / 1N",
    blurb: "Belur Math, Kumartuli clay workshops, trams and a long food walk.",
    image: { src: `${cdn}/trips/kolkata-city-of-joy-heritage-budget/07-howrah-bridge-at-sunrise.jpg`, alt: "Howrah Bridge at sunrise" },
    nextDeparture: "Sat 16 Jan",
    seatsLeft: 3,
    price: 6499,
    stops: ["Howrah", "Belur Math", "Kumartuli"],
  },
  sundarbansSoldOut: {
    href: "/trips/sundarbans-weekend",
    title: "Sundarbans Weekend: Creeks, Canopy Walk and Bonbibi",
    route: "Kolkata → Godkhali · 2D / 1N",
    blurb: "A day on the creeks, the canopy walk and a Bonbibi folk night.",
    image: { src: `${cdn}/trips/sundarbans-mangrove-tiger-safari-budget/07-sundarbans-mangroves.jpg`, alt: "Sundarbans mangroves" },
    nextDeparture: "Sat 23 Jan",
    seatsLeft: 0,
    price: 7499,
  },
  coast: {
    href: "/trips/puri-chilika-gopalpur-daringbadi",
    title: "Coast to Clouds: Puri, Chilika, Gopalpur and Daringbadi",
    route: "Howrah → Daringbadi · 7D / 6N",
    blurb: "Puri sunrise, Konark, a boat on Chilika, Gopalpur's quiet beach, then pine hills at Daringbadi.",
    image: { src: `${cdn}/trips/puri-chilika-gopalpur-daringbadi/01-sunrise-on-puri-beach.jpg`, alt: "Sunrise on Puri beach" },
    nextDeparture: "Fri 22 Jan",
    seatsLeft: 5,
    price: 21999,
    stops: ["Howrah", "Puri", "Konark", "Chilika", "Gopalpur-on-Sea", "Daringbadi"],
  },
  digha: {
    href: "/trips/digha-mandarmani-weekend",
    title: "Digha & Mandarmani Weekend",
    route: "Kolkata → Mandarmani · 2D / 1N",
    blurb: "Tajpur's empty beach, New Digha at sunset and a night by the sea at Mandarmani.",
    image: { src: `${cdn}/trips/digha-mandarmani-tajpur-coastal-escape-budget/07-mandarmani-at-sunset.jpg`, alt: "Mandarmani at sunset" },
    nextDeparture: "Sat 16 Jan",
    seatsLeft: 12,
    price: 6999,
    stops: ["Kolkata", "Kolaghat", "Tajpur", "New Digha"],
  },
} satisfies Record<string, TourSummary>;

export const departures: Departure[] = [
  { id: "2027-01-09", start: "Sat 09 Jan", end: "Wed 13 Jan 2027", price: 16599, seatsLeft: 9, totalSeats: 12, departTime: "15:10" },
  { id: "2027-01-23", start: "Sat 23 Jan", end: "Wed 27 Jan 2027", price: 18499, seatsLeft: 4, totalSeats: 12, peak: true, departTime: "15:10" },
  { id: "2027-02-13", start: "Sat 13 Feb", end: "Wed 17 Feb 2027", price: 16599, seatsLeft: 12, totalSeats: 12, departTime: "15:10" },
  { id: "2027-03-06", start: "Sat 06 Mar", end: "Wed 10 Mar 2027", price: 16599, seatsLeft: 1, totalSeats: 12, departTime: "15:10" },
];

export const boardRows: BoardRow[] = [
  { href: tours.vizag.href, date: "Sat 09 Jan", trip: tours.vizag.title, days: "5D", price: 16599, seatsLeft: 9 },
  { href: tours.kolkata.href, date: "Sat 16 Jan", trip: tours.kolkata.title, days: "2D", price: 6499, seatsLeft: 3 },
  { href: tours.digha.href, date: "Sat 16 Jan", trip: tours.digha.title, days: "2D", price: 6999, seatsLeft: 12 },
  { href: tours.coast.href, date: "Fri 22 Jan", trip: tours.coast.title, days: "7D", price: 21999, seatsLeft: 5 },
];

// Light values are the push palette in globals.css :root. Dark values mirror the
// dark blocks there (not yet retuned for the push reskin).
export const colourTokens: { name: string; token: string; light: string; dark: string; use: string }[] = [
  { name: "Paper", token: "stock", light: "#F5F4F0", dark: "#121821", use: "Page ground" },
  { name: "Card", token: "card", light: "#FFFFFF", dark: "#1B2330", use: "Cards, inputs, the pass" },
  { name: "Sunk", token: "sunk", light: "#EFEDE7", dark: "#222B39", use: "Quiet fills, review cards" },
  { name: "Ink", token: "ink", light: "#121B26", dark: "#E8EBE2", use: "Text, route lines, primary" },
  { name: "Muted", token: "muted", light: "#4B5462", dark: "#A4ADBA", use: "Secondary text, labels" },
  { name: "Placeholder", token: "placeholder", light: "#7A828E", dark: "#7E8898", use: "Input placeholder" },
  { name: "Field line", token: "line", light: "#D4D0C6", dark: "#4E596B", use: "Form field borders only" },
  { name: "Rule", token: "rule", light: "#DEDBD3", dark: "#2A3342", use: "Hairlines, taken seats" },
  { name: "Quiet stop", token: "dash-muted", light: "#9AA3AE", dark: "#6B7686", use: "Cancelled / expired routes" },
  { name: "Primary", token: "passport", light: "#121B26", dark: "#30598F", use: "Primary fill (ink)" },
  { name: "Tint", token: "passport-tint", light: "#E7E5DF", dark: "#1D2D45", use: "Chips, secondary buttons" },
  { name: "Red", token: "red", light: "#B83A2C", dark: "#FF8A7A", use: "Hurry, errors, last stop" },
  { name: "Green", token: "green", light: "#2F6B4F", dark: "#7BD3AE", use: "Confirmed dot + text" },
  { name: "Amber", token: "amber", light: "#8A5A00", dark: "#F0C46A", use: "Pending dot + text" },
  { name: "Night", token: "board", light: "#0F1620", dark: "#080B10", use: "Departure board, footer" },
  { name: "Flap tile", token: "flap-tile", light: "#2A3546", dark: "#2A3546", use: "Split-flap tiles" },
  { name: "On night", token: "on-board", light: "#F5F4F0", dark: "#F5F4F0", use: "Text on night" },
  { name: "Coral", token: "coral", light: "#E8604E", dark: "#E8604E", use: "Last stop on night" },
];
