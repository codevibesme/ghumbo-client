import Link from "next/link";
import { buttonClasses } from "@/components/ui/variants";
import { cn } from "@/lib/cn";

/**
 * Mobile sticky action bar on tour + checkout pages: 80px, card ground, a
 * hairline and soft shadow on top, meta + price on the left, primary on the right.
 * Pass `href` for a link, or `form` to submit that form (checkout).
 */
export function StickyActionBar({
  meta,
  price,
  href,
  form,
  disabled,
  label = "Grab my seat →",
  note,
  metaBelow,
  className,
}: {
  /** "Sat 26 Dec · Only 4 left" */
  meta: string;
  /** "₹9,499" */
  price: string;
  label?: string;
  /** One centred line above the row ("Seats held for 10 minutes · secure payment"). */
  note?: string;
  /** Price first, meta under it ("₹7,799 / per person"), as at checkout. */
  metaBelow?: boolean;
  className?: string;
} & ({ href: string; form?: never; disabled?: never } | { form: string; href?: never; disabled?: boolean })) {
  const button = buttonClasses({ className: "flex-1 px-3" });
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex flex-col gap-3 border-t border-rule bg-card px-4 shadow-[0_-8px_24px_rgb(18_27_38/0.06)] md:hidden",
        note ? "pt-3 pb-4" : "h-20 justify-center py-3",
        className,
      )}
    >
      {note && (
        <span className="text-center text-[13px] leading-none text-muted">
          {note}
        </span>
      )}
      <div className="flex items-center gap-3">
        <span className={cn("flex shrink-0 gap-1", metaBelow ? "flex-col-reverse gap-1.5" : "flex-col")}>
          <span className="text-[13px] leading-none text-muted">{meta}</span>
          <span className="text-[22px] font-extrabold leading-none tracking-[-0.02em]">{price}</span>
        </span>
        {href !== undefined ? (
          <Link href={href} className={button}>
            {label}
          </Link>
        ) : (
          <button type="submit" form={form} disabled={disabled} className={button}>
            {label}
          </button>
        )}
      </div>
    </div>
  );
}
