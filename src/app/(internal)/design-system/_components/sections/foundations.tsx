import { Logo, LogoMark } from "@/components/layout/logo";
import { TearLine } from "@/components/ui/tear-line";
import { Section, Spec } from "../parts";
import { colourTokens } from "../sample-data";
import { rules, typeScale } from "../specimens";

export function FoundationsSections() {
  return (
    <>
      <Section
        id="rules"
        kicker="Push reskin · Dec 2026"
        title="Ticket, grown up"
        note="The rules behind every screen, email and print piece. The canvas page “Reskin · Audit & direction” holds the designs."
      >
        <ol className="m-0 grid list-none gap-x-8 gap-y-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {rules.map(([title, body], i) => (
            <li key={title} className="flex flex-col gap-2">
              <span className="font-mono text-[13px] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="type-h3">{title}</span>
              <span className="type-small text-muted">{body}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="logo" kicker="00 · Brand" title="Route g" note="The g's tail loops back into the line “humbo” sits on, ending at a red stop. Minimum 96px wide; below that use the mark. Never stretch, recolour, outline or set in caps.">
        <div className="grid gap-4 md:grid-cols-2">
          <Spec label="Ink on paper">
            <div className="flex items-center justify-center rounded-ticket bg-card px-8 py-12">
              <Logo className="w-64" />
            </div>
          </Spec>
          <Spec label="Paper on night · coral stop">
            <div className="flex items-center justify-center rounded-ticket bg-board px-8 py-12">
              <Logo tone="stock" className="w-64" />
            </div>
          </Spec>
        </div>
        <div className="grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Spec label="Sizes · footer 240 · header 128 · minimum 96">
            <div className="flex flex-wrap items-end gap-8 rounded-ticket bg-card p-6">
              <Logo className="w-60" />
              <Logo className="w-32" />
              <Logo className="w-24" />
            </div>
          </Spec>
          <Spec label="Mark · app icon, favicon, avatars">
            <div className="flex flex-wrap items-end gap-4">
              <span className="flex size-24 items-center justify-center rounded-[22px] bg-board">
                <LogoMark tone="stock" className="w-14" />
              </span>
              <span className="flex size-16 items-center justify-center rounded-[15px] bg-card">
                <LogoMark className="w-10" />
              </span>
              <span className="flex size-8 items-center justify-center rounded-[7px] bg-card">
                <LogoMark className="w-6" />
              </span>
              <span className="flex size-4 items-center justify-center">
                <LogoMark className="w-4" />
              </span>
            </div>
          </Spec>
        </div>
      </Section>

      <Section id="foundations" kicker="01 · Foundations" title="Colour, type, shape" note="Utilities read CSS variables, so every token flips with the theme. Hex pairs are light / dark.">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {colourTokens.map((c) => (
            <div key={c.token} className="flex flex-col gap-2.5">
              <div
                className="h-16 rounded-ticket shadow-[inset_0_0_0_1px_var(--g-rule)]"
                style={{ background: `var(--g-${c.token})` }}
              />
              <div className="flex flex-col gap-1">
                <span className="text-[14px] font-semibold">{c.name}</span>
                <span className="font-mono text-[11px] leading-[1.3] text-muted">
                  {c.token} · {c.light} / {c.dark}
                </span>
                <span className="text-[12px] leading-[1.3] text-muted">{c.use}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="ticket-surface divide-y divide-rule">
          {typeScale.map((t) => (
            <div key={t.name} className="grid gap-2 px-5 py-4 md:grid-cols-[110px_260px_minmax(0,1fr)] md:items-baseline md:gap-6">
              <span className="font-mono text-[13px] font-medium text-red">{t.name}</span>
              <span className="font-mono text-[12px] text-muted">{t.spec}</span>
              <span className={`${t.cls} min-w-0 break-words`}>{t.sample}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Spec label="Spacing · 4-based">
            <div className="flex flex-wrap items-end gap-2">
              {[4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96].map((s) => (
                <span key={s} className="flex flex-col items-center gap-1">
                  <span className="block w-3 rounded-[2px] bg-ink" style={{ height: s }} />
                  <span className="font-mono text-[10px] text-muted">{s}</span>
                </span>
              ))}
            </div>
          </Spec>
          <Spec label="Radii · ticket 14 · field 4 · pill">
            <div className="flex items-center gap-3">
              <span className="ticket-surface flex h-14 w-20 items-center justify-center font-mono text-[11px]">14</span>
              <span className="flex h-11 w-20 items-center justify-center rounded-field border border-line bg-card font-mono text-[11px]">4</span>
              <span className="flex h-11 w-20 items-center justify-center rounded-full bg-passport font-mono text-[11px] text-on-passport">pill</span>
            </div>
          </Spec>
          <Spec label="Perforation · on the pass only">
            <div className="ticket-surface">
              <div className="px-5 py-4 type-small">Pass body</div>
              <TearLine />
              <div className="px-5 py-4 type-small text-muted">Stub</div>
            </div>
          </Spec>
        </div>
      </Section>
    </>
  );
}
