import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

/** Live destination: photo, "Live · 9 trips", name, line, CTA. Whole card links. */
export function DestinationCard({
  href,
  name,
  blurb,
  tripCount,
  image,
  className,
}: {
  href: string;
  name: string;
  blurb: string;
  tripCount: number;
  image: { src: string; alt: string };
  className?: string;
}) {
  return (
    <Link href={href} className={cn("group flex flex-col gap-4 text-ink no-underline", className)}>
      <span className="relative aspect-video overflow-hidden rounded-ticket bg-sunk">
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 720px) 384px, 100vw" className="object-cover" />
      </span>
      <span className="flex flex-1 flex-col gap-2">
        <Badge tone="open">
          Live · {tripCount} {tripCount === 1 ? "trip" : "trips"}
        </Badge>
        <h3 className="m-0 type-h3 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{name}</h3>
        <p className="m-0 type-small text-muted">{blurb}</p>
        <span className="mt-auto pt-2 text-[15px] font-semibold leading-none text-ink underline decoration-[1.5px] underline-offset-4">
          See {name} trips
        </span>
      </span>
    </Link>
  );
}

/**
 * Destination card (Home "Where we go", country page): photo, Live status, name,
 * blurb, facts as plain rows, "from" price and a text CTA. No frame or tear; the
 * whole card links. Coming-soon places use <ComingSoonCard> instead.
 */
export function DestinationTicket({
  href,
  name,
  blurb,
  badge,
  badgeTone = "open",
  image,
  facts,
  priceLabel,
  price,
  cta,
  className,
}: {
  href: string;
  name: string;
  blurb: string;
  /** "Live · 9 trips" */
  badge: string;
  /** "outline" for a coming-soon place. */
  badgeTone?: "open" | "outline";
  image: { src: string; alt: string } | null;
  facts: { label: string; value: string; wide?: boolean }[];
  /** "9 trips · from, per person" */
  priceLabel: string;
  price: string;
  cta: string;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("group flex min-w-0 flex-col gap-5 text-ink no-underline", className)}>
      <span className="relative h-[240px] overflow-hidden rounded-ticket bg-sunk">
        {image ? (
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 720px) 384px, 100vw" className="object-cover" />
        ) : (
          <MountainsDrawing />
        )}
      </span>
      <span className="flex flex-1 flex-col gap-3">
        <Badge tone={badgeTone}>{badge}</Badge>
        <h3 className="m-0 text-[40px] font-extrabold leading-[0.9] tracking-[-0.01em] [font-stretch:68%] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{name}</h3>
        <p className="m-0 type-body text-muted">{blurb}</p>
        {facts.length > 0 && (
          <span className="flex flex-col">
            {facts.map((f) => (
              <span key={f.label} className="flex items-baseline justify-between gap-4 border-t border-rule py-2.5">
                <span className="type-stub shrink-0 text-muted">{f.label}</span>
                <span className="min-w-0 text-right text-[15px] font-semibold leading-[1.3]">{f.value}</span>
              </span>
            ))}
          </span>
        )}
        <span className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-rule pt-3">
          <span className="flex flex-col gap-1">
            <span className="type-stub text-muted">{priceLabel}</span>
            <span className="type-price-m">{price}</span>
          </span>
          <span className="inline-flex min-h-11 items-center text-[15px] font-semibold leading-none text-ink underline decoration-[1.5px] underline-offset-4">
            {cta.replace(/\s*→$/, "")}
          </span>
        </span>
      </span>
    </Link>
  );
}

/**
 * Coming-soon destination. Never a photo: ink line drawing on paper, an
 * "Opening" status and a "Notify me" action (pass a Button as `action`).
 */
export function ComingSoonCard({
  name,
  blurb,
  opening,
  illustration = <MountainsDrawing />,
  action,
  className,
}: {
  name: string;
  blurb: string;
  /** "Opening 2027" */
  opening: string;
  illustration?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-4 text-ink", className)}>
      <div className="aspect-video overflow-hidden rounded-ticket bg-sunk">{illustration}</div>
      <div className="flex flex-1 flex-col gap-2">
        <Badge tone="outline">{opening}</Badge>
        <h3 className="m-0 type-h3">{name}</h3>
        <p className="m-0 type-small text-muted">{blurb}</p>
        {action && <div className="mt-auto pt-2">{action}</div>}
      </div>
    </div>
  );
}

/** Default coming-soon drawing: ridge, sun and a route ending at the red stop. */
export function MountainsDrawing() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden className="block size-full">
      <rect width="320" height="180" fill="var(--g-sunk)" />
      <circle cx="250" cy="48" r="16" fill="none" stroke="var(--g-red)" strokeWidth="2" />
      <path
        d="M0 150 L70 70 L110 110 L160 40 L230 130 L270 95 L320 140"
        fill="none"
        stroke="var(--g-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M140 68 L160 40 L178 64" fill="none" stroke="var(--g-ink)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M40 162 C80 150 100 172 150 158 S240 150 292 162" fill="none" stroke="var(--g-ink)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="162" r="5" fill="var(--g-sunk)" stroke="var(--g-ink)" strokeWidth="3" />
      <circle cx="298" cy="163" r="7" fill="var(--g-red)" />
    </svg>
  );
}
