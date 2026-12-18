"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { Kicker } from "@/components/ui/section-header";
import { useSignedInUser } from "@/features/account/hooks";
import { formatMonthYear, formatPhone } from "@/features/account/lib";
import { SignOutButton } from "@/features/auth/components/sign-out-button";
import { fullName, initials, photoUrl } from "@/features/auth/session";
import type { User } from "@/features/auth/types";
import { NotificationPreferences } from "@/features/notifications/components/notification-preferences";
import { SavedTravelers } from "@/features/travelers/components/saved-travelers";

const SECTIONS = [
  { id: "details", label: "Details" },
  { id: "travellers", label: "Saved travellers" },
  { id: "notifications", label: "Notifications" },
  { id: "sign-out", label: "Sign out" },
];

/** T14. Signed-in only: sends signed-out visitors to /sign-in and back. */
export function ProfileDetails() {
  const user = useSignedInUser("/profile");
  const active = useActiveSection(Boolean(user));

  return (
    <>
      <div className="flex flex-col gap-2">
        <Kicker>{user ? `Account · ${fullName(user)}` : "Account"}</Kicker>
        <h1 className="m-0 type-h1">Profile &amp; settings</h1>
      </div>

      {!user ? (
        <div className="h-80 animate-pulse rounded-ticket bg-card" aria-busy="true" />
      ) : (
        <div className="grid items-start gap-12 min-[60rem]:grid-cols-[240px_minmax(0,1fr)]">
          <nav
            aria-label="Account sections"
            className="sticky top-6 hidden flex-col gap-1 min-[60rem]:flex"
          >
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={s.id === active ? "true" : undefined}
                className="flex min-h-11 items-center rounded-full px-4 text-[16px] font-medium leading-none text-ink no-underline hover:bg-sunk aria-[current]:bg-passport-tint aria-[current]:font-semibold"
              >
                {s.label}
              </a>
            ))}
          </nav>

          <div className="flex min-w-0 flex-col gap-6">
            <TravellerCard user={user} />
            <SavedTravelers user={user} />
            <NotificationPreferences />
            <section
              id="sign-out"
              aria-labelledby="sign-out-h"
              className="flex scroll-mt-6 flex-wrap items-center justify-between gap-4 rounded-ticket bg-card p-4 md:px-6 md:py-5"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <h2 id="sign-out-h" className="m-0 type-h4">
                  Sign out
                </h2>
                <p className="m-0 break-words type-small text-muted">
                  Signed in on this device as {user.email || (user.phone ? formatPhone(user.phone) : fullName(user))}
                </p>
              </div>
              <SignOutButton className="h-11 px-[18px] text-[15px]" />
            </section>
          </div>
        </div>
      )}
    </>
  );
}

/**
 * The section the reader is on, for the side nav: the last one whose top has passed the
 * upper third of the screen, or the last section once the page can't scroll further.
 */
function useActiveSection(ready: boolean) {
  const [active, setActive] = useState(SECTIONS[0].id);
  useEffect(() => {
    if (!ready) return;
    const update = () => {
      const line = window.innerHeight / 3;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && (atBottom || el.getBoundingClientRect().top <= line)) current = s.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [ready]);
  return active;
}

/** Read-only for now: editing a profile is turned off. A quiet card: night header with the logo, then the facts. */
function TravellerCard({ user }: { user: User }) {
  const photo = photoUrl(user);
  const letters = initials(user);

  return (
    <section id="details" aria-labelledby="details-h" className="flex scroll-mt-6 flex-col rounded-ticket bg-card">
      <div className="on-board flex items-center justify-between gap-3 rounded-t-ticket bg-board px-4 py-4 text-on-board md:px-6">
        <h2 id="details-h" className="m-0 text-[15px] font-semibold">
          Traveller card
        </h2>
        <Logo tone="stock" className="w-[104px]" />
      </div>

      <div className="flex flex-col gap-4 p-4 md:flex-row md:items-start md:gap-8 md:p-6">
        <span
          aria-hidden
          className="relative inline-flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-passport font-sans text-[36px] font-extrabold leading-none text-on-passport [font-stretch:72%] md:size-28 md:text-[44px]"
        >
          {photo ? <Image src={photo} alt="" fill sizes="(min-width: 720px) 112px, 96px" className="object-cover" /> : letters}
        </span>

        <dl className="m-0 grid min-w-0 flex-1 grid-cols-2 gap-4 md:gap-x-6 md:gap-y-5">
          <CardFact label="First name">{user.firstName}</CardFact>
          <CardFact label="Last name">{user.lastName || <span className="font-normal text-muted">Not added</span>}</CardFact>
          <CardFact label="Email" wide>{user.email ?? <span className="font-normal text-muted">Not added</span>}</CardFact>
          <CardFact label="Mobile" wide>
            {user.phone ? (
              <span className="font-mono text-[15px] font-medium">{formatPhone(user.phone)}</span>
            ) : (
              <span className="font-normal text-muted">Not added</span>
            )}
          </CardFact>
          <CardFact label="Member since">{formatMonthYear(user.createdAt)}</CardFact>
        </dl>
      </div>
    </section>
  );
}

function CardFact({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) {
  return (
    // Phone: two columns, with email and mobile across both. Desktop: two columns throughout.
    <div className={wide ? "col-span-2 flex min-w-0 flex-col gap-1 md:col-span-1" : "flex min-w-0 flex-col gap-1"}>
      <dt className="type-stub text-muted">{label}</dt>
      <dd className="m-0 break-words text-[16px] font-semibold leading-[1.35]">{children}</dd>
    </div>
  );
}
