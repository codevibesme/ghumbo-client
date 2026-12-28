import { Calendar, ChevronDown, Ticket, User, Users } from "lucide-react";
import type { ReactNode } from "react";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { buttonClasses } from "@/components/ui/variants";
import { RouteSpine, RouteSpineItem } from "@/features/tours/components/route-line";

/* ------------------------------------------------------------------ */
/* Hero search · Where / When / Vibe joined into one bar, GET → /trips  */
/* ------------------------------------------------------------------ */

function SearchSelect({
  label,
  name,
  options,
  last,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  last?: boolean;
}) {
  return (
    <label
      className={`flex min-w-0 flex-col justify-center gap-1 border-b border-rule px-4 py-2.5 md:min-h-14 md:flex-1 md:border-b-0 md:py-0 ${last ? "" : "md:border-r"}`}
    >
      <span className="type-label">{label}</span>
      <span className="relative block">
        <select
          name={name}
          className="w-full cursor-pointer appearance-none border-0 bg-transparent pr-7 font-sans text-[16px] font-semibold leading-[1.2] text-ink outline-none"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown size={20} strokeWidth={1.75} aria-hidden className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2" />
      </span>
    </label>
  );
}

export function HeroSearch({
  destinations,
  months,
  vibes,
}: {
  destinations: { value: string; label: string }[];
  months: { value: string; label: string }[];
  /** Trip tag labels; the field is left out until trips have tags. */
  vibes: { value: string; label: string }[];
}) {
  return (
    <form
      action="/trips"
      aria-label="Find a trip"
      className="flex flex-col gap-1 rounded-ticket bg-card p-1.5 md:flex-row md:items-center md:rounded-full md:pl-3"
    >
      <SearchSelect label="Where" name="destination" options={[{ value: "", label: "Anywhere" }, ...destinations]} />
      <SearchSelect label="When" name="month" options={[{ value: "", label: "Any month" }, ...months]} last={!vibes.length} />
      {vibes.length > 0 && <SearchSelect label="Vibe" name="vibe" options={[{ value: "", label: "Any vibe" }, ...vibes]} last />}
      <button type="submit" className={buttonClasses({ className: "w-full md:w-auto md:flex-none" })}>
        Find trips →
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Why Ghumbo                                                          */
/* ------------------------------------------------------------------ */

const WHY: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <Calendar size={24} strokeWidth={1.75} aria-hidden />,
    title: "Fixed dates",
    body: "Every trip leaves on a set day. Pick one, grab a seat, done. No 40-tab planning spree.",
  },
  {
    icon: <Users size={24} strokeWidth={1.75} aria-hidden />,
    title: "One price, all in",
    body: "Stays, transfers, permits and your coordinator in one payment. Taxes included, no surprise add-ons.",
  },
  {
    icon: <Ticket size={24} strokeWidth={1.75} aria-hidden />,
    title: "Stays, transfers and permits sorted",
    body: "Homestays, jeeps, ferries and the paperwork. You just show up at the hub.",
  },
  {
    icon: <User size={24} strokeWidth={1.75} aria-hidden />,
    title: "A coordinator on every trip",
    body: "Someone who knows the 4 am alarm, the good momo shop and the way back.",
  },
];

export function WhyGhumbo() {
  return (
    <section className="page-container flex flex-col gap-6 py-7 md:py-10">
      <SectionHeader title="The boring bits, handled" />
      <div className="grid gap-x-8 md:grid-cols-2 min-[62.5625rem]:grid-cols-4">
        {WHY.map((w) => (
          <div key={w.title} className="flex flex-col gap-2 border-t border-rule py-5">
            <span className="flex text-ink">{w.icon}</span>
            <h3 className="m-0 text-[18px] font-bold leading-[1.3]">{w.title}</h3>
            <p className="m-0 type-small text-muted">{w.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Book in three steps                                                 */
/* ------------------------------------------------------------------ */

const STEPS = [
  { title: "Pick a date", body: "Choose a trip and a fixed departure. The board warns you when seats run low." },
  { title: "Pay for your seat", body: "One payment, taxes included. Done. 90% back if plans change 30+ days out." },
  {
    title: "Show up",
    body: "Trip pack lands 7 days before. Meet your coordinator at the station.",
  },
];

export function BookingSteps() {
  return (
    <section className="page-container flex flex-col gap-8 pt-7 pb-7 md:pt-10 md:pb-24">
      <SectionHeader title="Book in three steps" action={<TextLink href="/how-it-works">How it works</TextLink>} />
      {/* Desktop: the steps sit on one route, left to right, ending at the red stop. */}
      <div aria-hidden className="hidden items-center md:flex">
        {STEPS.map((s, i) => (
          <span key={s.title} className="contents">
            {i > 0 && <span className="h-1.5 flex-1 bg-ink" />}
            {i < STEPS.length - 1 ? (
              <span className="size-3.5 shrink-0 rounded-full bg-stock shadow-[inset_0_0_0_4px_var(--g-ink)]" />
            ) : (
              <span className="size-[22px] shrink-0 rounded-full bg-red" />
            )}
          </span>
        ))}
      </div>
      <ol className="m-0 hidden list-none grid-cols-3 gap-8 p-0 md:grid">
        {STEPS.map((s, i) => (
          <li key={s.title} className={i === STEPS.length - 1 ? "text-right" : i === 1 ? "text-center" : undefined}>
            <h3 className="m-0 type-h3">{s.title}</h3>
            <p className={`m-0 mt-2 max-w-[34ch] type-body text-muted ${i === 1 ? "mx-auto" : i === STEPS.length - 1 ? "ml-auto" : ""}`}>
              {s.body}
            </p>
          </li>
        ))}
      </ol>
      {/* Phones: a vertical spine. */}
      <RouteSpine className="md:hidden">
        {STEPS.map((s, i) => (
          <RouteSpineItem key={s.title} last={i === STEPS.length - 1}>
            <h3 className="m-0 type-h3">{s.title}</h3>
            <p className="m-0 mt-1.5 type-body text-muted">{s.body}</p>
          </RouteSpineItem>
        ))}
      </RouteSpine>
    </section>
  );
}
