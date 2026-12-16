import { CalendarDays, Check, ChevronDown, Mail, Phone, UserRound, UsersRound, X } from "lucide-react";
import type { Metadata } from "next";
import { HOME_CITY } from "@/config/seo";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionHeader } from "@/components/ui/section-header";
import { TearLine } from "@/components/ui/tear-line";
import { buttonClasses } from "@/components/ui/variants";
import { business, legalLinks } from "@/config/legal";
import { supportEmail, supportPhone } from "@/config/site";
import { getAllTrips } from "@/features/tours/api";
import { RouteLine } from "@/features/tours/components/route-line";
import { isListable } from "@/features/tours/mappers";
import { cn } from "@/lib/cn";
import { formatINR } from "@/lib/format";

/*
 * T07 How it works. Static copy from the canvas (instant checkout, 21 Nov 2026).
 * There are no child fares (one price per seat, decided 22 Nov 2026), so the
 * canvas's child-price lines are left out. The canvas's first FAQ still describes the
 * retired pay-by-link flow; it's rewritten here for Razorpay checkout. The
 * support phone and business name come from the env; values the canvas leaves
 * open ([Single supplement] …) stay as its own placeholders until we have them.
 * Trip count and lowest price come from the catalog.
 */

export async function generateMetadata(): Promise<Metadata> {
  const trips = (await getAllTrips()).filter(isListable);
  const cover = trips[0]?.asset;
  return {
    title: "How Ghumbo works",
    description:
      `Pick a date, pay for your seat online and just show up. Fully planned trips from ${HOME_CITY}: stays, trains, transfers and permits, all sorted.`,
    alternates: { canonical: "/how-it-works" },
    openGraph: cover ? { images: [{ url: cover.url, alt: cover.label ?? "A Ghumbo trip" }] } : undefined,
  };
}

const STEPS: { kicker: string; title: string; body: string; points: string[]; note?: string }[] = [
  {
    kicker: "Pick a departure",
    title: "Choose a trip and a fixed date",
    body: "Every trip leaves on set dates with a set plan. Each departure shows the price, and warns you when seats run low.",
    points: [
      "Prices are per person, twin sharing, taxes included",
      "Couples share a room (ask for a double bed) and pay per person",
      "Peak dates (Christmas week, May holidays) cost more",
    ],
  },
  {
    kicker: "Pay for your seat",
    title: "Tick your travellers, pay once",
    body: "Sign in, tick who’s coming and pay by UPI, card or netbanking. We hold your seats for 10 minutes while you pay.",
    points: ["UPI, cards and netbanking via Razorpay", "Seats confirmed the moment you pay", "Receipt in your inbox right after"],
    note: "90% BACK IF YOU CANCEL 30+ DAYS OUT",
  },
  {
    kicker: "Show up",
    title: "We handle the rest",
    body: "Your trip pack lands up to 7 days before you leave: where to meet, who to call and a packing list. On day one, your coordinator meets you at the hub.",
    points: [
      "Room-mates matched by gender, or pay for a solo room",
      supportPhone ? `Questions? Call ${supportPhone.display} any time` : `Questions? Write to ${supportEmail} any time`,
      "Your trip pack lands up to 7 days before you leave",
      "Meet your coordinator at the hub on day one",
    ],
  },
];

const FINE_PRINT = [
  {
    icon: CalendarDays,
    title: "What’s a fixed departure?",
    body: "A trip that leaves on a set date with a set plan, whether you come with friends or alone. Seats are shared, so stays, jeeps and a coordinator cost less per head.",
  },
  {
    icon: UserRound,
    title: "Coming solo?",
    body: "You’ll room with someone of the same gender, or pay a single supplement of [Single supplement] for a room to yourself. Plenty of travellers come alone.",
  },
  {
    icon: UsersRound,
    title: "How do refunds work?",
    body: "Cancel from My trips any time. 30+ days out you get 90% back, 15–29 days 50%, 7–14 days 25%, under 7 days nothing. Refunds land in 5–7 working days.",
  },
];

const IN_EVERY_TRIP = [
  "Stays, twin sharing",
  "Transfers from the hub and back",
  "Sightseeing transport on the plan",
  "Entry fees and permits on the itinerary",
  "A Ghumbo coordinator on every trip",
  "Meals as listed on each trip",
];

const NEVER_INCLUDED = ["Train or flight to the hub", "Meals not listed", "Optional add-ons", "Tips and travel insurance"];

const MONEY = [
  { step: "Step 1 · book", amount: "Full price", mono: true, body: "Pay the full trip price online. Seats confirmed instantly, receipt by email." },
  {
    step: "Step 2 · if plans change",
    amount: "90% back",
    mono: true,
    body: "Cancel 30+ days out from My trips. 50% back at 15–29 days, 25% at 7–14.",
  },
  {
    step: "Step 3 · if we cancel",
    amount: "100% back",
    mono: false,
    body: "Every rupee back within 7 working days, or a free move to another date. Your pick.",
  },
];

const FAQS: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: "How do I pay, and how do I know it’s really you?",
    a: `You pay on Razorpay’s secure checkout when you book, and the payee is ${business.name}. Your receipt comes from billing@mail.ghumbo.com. We never ask for an OTP, card details or a transfer to a personal account over the phone. If anyone does, hang up and ${supportPhone ? `call ${supportPhone.display}` : `write to ${supportEmail}`}.`,
  },
  {
    q: "Do I need an account to book?",
    a: "Yes, a quick one. Sign in with Google, your phone or email. No passwords. It keeps your travellers, bookings and receipts in one place.",
  },
  {
    q: "Is the train to the start point included?",
    a: "Every trip starts and ends in Kolkata. For Shantiniketan, Odisha and Vizag–Araku, the train from Howrah and back is included. Kolkata, Sundarbans, Digha and Gangasagar trips pick you up by road in central Kolkata. Getting to Kolkata itself is on you.",
  },
  {
    q: "What does twin sharing mean?",
    a: "Two people to a room. Couples share one room and each pays the adult price. Solo travellers share with someone of the same gender.",
  },
  {
    q: "Can I bring a child?",
    a: "Yes. Add them as travellers with their date of birth so we plan the room. Everyone pays the same price per seat.",
  },
  {
    q: "Why do some dates cost more?",
    a: "Peak dates around Christmas, New Year and the May holidays cost more because stays and jeeps do. They carry a PEAK badge on every departure.",
  },
  {
    q: "What if I need to cancel?",
    a: "30+ days out: 90% back. 15–29 days: 50%. 7–14 days: 25%. Under 7 days or no-show: no refund. Cancel from My trips; refunds land in 5–7 working days.",
    link: { label: `Read the full ${legalLinks.cancellation.label.toLowerCase()}`, href: legalLinks.cancellation.href },
  },
  {
    q: "Who is the coordinator?",
    a: "A Ghumbo team member who travels with you and handles tickets, timings and the early starts. You get their name and number in your trip pack.",
  },
  {
    q: "How do I reach you?",
    a: `${supportPhone ? `Call ${supportPhone.display} or write` : "Write"} to ${supportEmail}. We reply within [Support reply time].`,
  },
];

/** FAQPage is optional (docs/seo-geo-guidelines.md §5); only the answers that carry no open placeholder go in. */
function faqLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.filter((f) => !f.a.includes("[")).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export default async function HowItWorksPage() {
  const trips = (await getAllTrips()).filter(isListable);
  const from = trips.length ? Math.min(...trips.map((t) => t.startingPrice.amount)) : null;
  const count = `${trips.length} ${trips.length === 1 ? "trip" : "trips"}`;

  return (
    <main className="page-container flex flex-1 flex-col gap-14 pb-10 md:gap-20 md:pb-24">
      <JsonLd data={faqLd()} />

      <section className="grid items-center gap-12 pt-6 md:pt-12 min-[960px]:grid-cols-[minmax(0,1fr)_420px]">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <span className="type-label text-red">How it works</span>
              <h1 className="m-0 type-h1">Pick a date. We sort the rest.</h1>
            </div>
            <p className="m-0 max-w-[52ch] type-body-l">
              Every Ghumbo trip runs on fixed dates with the whole plan done. Pick a date, pay for your seat, and the only
              thing left to plan is your playlist.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 *:flex-[1_1_100%] md:*:flex-none">
            <Link href="/trips" className={buttonClasses()}>
              See all {count} →
            </Link>
            <a href="#faq" className={buttonClasses({ variant: "secondary" })}>
              Jump to the FAQ
            </a>
          </div>
        </div>
        <TripPass />
      </section>

      <section aria-labelledby="h-steps" className="flex flex-col gap-6">
        <SectionHeader kicker="The plan" title={<span id="h-steps">Three steps, then you go</span>} />
        <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="ticket-surface flex flex-col">
              <div className="flex min-h-20 items-stretch md:min-h-24">
                <span className="flex w-20 flex-none items-center justify-center rounded-tl-[4.5px] bg-passport text-[36px] font-extrabold leading-none text-on-passport [font-stretch:115%]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex flex-col justify-center gap-2 px-5 py-4">
                  <span className="type-label text-red">{s.kicker}</span>
                  <h3 className="m-0 type-h3">{s.title}</h3>
                </span>
              </div>
              <TearLine />
              <div className="flex flex-1 flex-col gap-4 p-5">
                <p className="m-0 type-body">{s.body}</p>
                <CheckList items={s.points} />
                {s.note && (
                  <span className="font-mono text-[12px] font-medium leading-[1.4] tracking-[0.04em] text-link">{s.note}</span>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="h-fine" className="flex flex-col gap-6">
        <SectionHeader kicker="Good to know" title={<span id="h-fine">The fine print, in plain words</span>} />
        <div className="grid gap-6 md:grid-cols-3">
          {FINE_PRINT.map(({ icon: Icon, title, body }) => (
            <div key={title} className="ticket-surface flex flex-col gap-3 p-5">
              <Icon size={24} aria-hidden className="text-link" />
              <h3 className="m-0 type-h3">{title}</h3>
              <p className="m-0 text-[14px] leading-[1.45] text-muted">{body}</p>
            </div>
          ))}
        </div>
        <div className="ticket-surface flex flex-col md:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-2 p-6">
            <h3 className="m-0 text-[18px] font-bold leading-[1.3] [font-stretch:110%]">In every trip</h3>
            <IconList items={IN_EVERY_TRIP} kind="in" className="md:grid md:grid-cols-2 md:gap-x-6" />
          </div>
          <TearLine orientation="vertical" className="hidden md:block" />
          <TearLine className="md:hidden" />
          <div className="flex flex-col gap-2 p-6 md:w-[340px] md:flex-none">
            <h3 className="m-0 text-[18px] font-bold leading-[1.3] [font-stretch:110%]">Never included</h3>
            <IconList items={NEVER_INCLUDED} kind="out" />
          </div>
        </div>
      </section>

      <section aria-labelledby="h-money" className="on-board flex flex-col gap-6 rounded-ticket bg-board p-5 text-on-board md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-2">
            <span className="type-label text-flap">Payments</span>
            <h2 id="h-money" className="m-0 type-h2 text-on-board">
              How the money works
            </h2>
          </div>
          <span className="font-mono text-[12px] font-medium leading-[1.4] tracking-[0.04em] text-board-label">
            ONE PAYMENT · TAXES INCLUDED · NO BOOKING FEE
          </span>
        </div>
        <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {MONEY.map((m) => (
            <li key={m.step} className="flex flex-col gap-2.5 rounded-ticket border border-board-rule p-5">
              <span className="type-label text-board-label">{m.step}</span>
              <span
                className={cn(
                  "text-[26px] leading-[1.1] text-flap",
                  m.mono ? "font-mono font-semibold" : "font-extrabold [font-stretch:110%]",
                )}
              >
                {m.amount}
              </span>
              <span className="text-[15px] leading-normal">{m.body}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="faq" aria-labelledby="h-faq" className="grid scroll-mt-24 items-start gap-6 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:gap-12">
        <div className="flex flex-col gap-4">
          <SectionHeader kicker="FAQ" title={<span id="h-faq">Questions, answered</span>} />
          <p className="m-0 type-body text-muted">The things people ask us most. Still stuck? We’re a phone call away.</p>
          <div className="flex flex-col gap-2 rounded-ticket border-2 border-dashed border-tear px-5 py-4">
            <span className="type-stub text-muted">Talk to us</span>
            {supportPhone && (
              <a
                href={supportPhone.href}
                className="inline-flex min-h-11 items-center gap-2 font-mono text-[15px] font-semibold leading-[1.2] text-link underline"
              >
                <Phone size={18} aria-hidden /> {supportPhone.display}
              </a>
            )}
            <a
              href={`mailto:${supportEmail}`}
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[15px] font-semibold leading-[1.2] text-link underline"
            >
              <Mail size={18} aria-hidden /> {supportEmail}
            </a>
          </div>
        </div>
        {/* <details> keeps every answer in the server HTML (AGENTS.md SEO rule). */}
        <div className="border-b-2 border-dashed border-tear">
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-t-2 border-dashed border-tear">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[18px] font-bold leading-[1.3] [font-stretch:110%] [&::-webkit-details-marker]:hidden">
                <h3 className="m-0 [font:inherit]">{f.q}</h3>
                <ChevronDown size={20} aria-hidden className="shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="m-0 max-w-[68ch] pb-5 type-body">
                {f.a}
                {f.link && (
                  <>
                    {" "}
                    <Link href={f.link.href} className="text-link underline underline-offset-[3px] hover:text-red">
                      {f.link.label} →
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="h-cta" className="ticket-surface flex flex-col md:flex-row">
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-5 md:p-8">
          <h2 id="h-cta" className="m-0 type-h2">
            Seen enough? Pick a date.
          </h2>
          <p className="m-0 type-body text-muted">
            {count} on the board{from !== null && `, from ${formatINR(from)}`}. New destinations every season.
          </p>
        </div>
        <TearLine orientation="vertical" className="hidden md:block" />
        <TearLine className="md:hidden" />
        <div className="flex items-center justify-center px-4 py-5 md:px-12 md:py-8">
          <Link href="/trips" className={buttonClasses({ variant: "secondary", className: "w-full md:w-auto" })}>
            See departures
          </Link>
        </div>
      </section>
    </main>
  );
}

function TripPass() {
  const facts = [
    ["Form", "2 minutes"],
    ["Booking fee", "₹0"],
    ["Seats held", "10 min while you pay"],
    ["Refund", "90% · 30+ days out"],
  ];
  return (
    <div className="ticket-surface flex min-w-0 flex-col max-[959px]:max-w-[460px]">
      <div className="flex items-center justify-between rounded-t-[4.5px] bg-passport px-5 py-3.5 text-on-passport">
        <span className="font-mono text-[12px] font-semibold leading-none tracking-[0.08em]">YOUR TRIP · 3 STEPS</span>
        <Logo tone="stock" ground="var(--g-passport)" className="w-[96px]" />
      </div>
      <div className="p-5">
        <RouteLine stops={["Pick", "Pay", "Pack", "Go"]} className="[&_span[aria-hidden]]:max-w-none" />
      </div>
      <TearLine />
      <dl className="m-0 grid grid-cols-2 gap-4 px-5 pt-[18px] pb-5">
        {facts.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1.5">
            <dt className="type-stub text-muted">{k}</dt>
            <dd className="m-0 font-mono text-[15px] font-semibold uppercase leading-[1.2]">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[20px_1fr] gap-2.5 text-[14px] leading-[1.45] text-muted">
          <Check size={18} aria-hidden className="mt-px text-green" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function IconList({ items, kind, className }: { items: string[]; kind: "in" | "out"; className?: string }) {
  const Icon = kind === "in" ? Check : X;
  return (
    <ul className={cn("m-0 list-none p-0", className)}>
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[20px_1fr] gap-3 py-2 text-[15px] leading-[1.4]">
          <Icon size={20} aria-hidden className={kind === "in" ? "text-green" : "text-muted"} />
          {item}
        </li>
      ))}
    </ul>
  );
}
