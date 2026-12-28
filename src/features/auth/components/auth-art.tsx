import Image from "next/image";

export type AuthPhoto = { src: string; alt: string };

const STUBS = [
  ["Bookings", "Tracked live"],
  ["Payment", "UPI, card, netbanking"],
  ["Seats", "Locked when you pay"],
] as const;

/** Right half of the sign-in split (960px and up): a full-bleed photo with its caption. */
export function AuthArt({ photo, place, region }: { photo: AuthPhoto | null; place: string; region: string }) {
  return (
    <div className="hidden p-6 min-[960px]:flex">
      <figure className="on-board relative m-0 flex min-h-[640px] w-full flex-col justify-end overflow-hidden rounded-ticket bg-board text-on-board">
        {photo && <Image src={photo.src} alt={photo.alt} fill sizes="50vw" loading="eager" className="object-cover" />}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(15_22_32/0)_45%,rgb(15_22_32/0.85)_100%)]" />
        <figcaption className="relative flex flex-col gap-6 p-8">
          <span className="flex flex-col gap-0.5">
            <span className="text-[18px] font-semibold leading-[1.3]">{place}</span>
            <span className="text-[14px] text-on-board/80">{region}</span>
          </span>
          <dl className="m-0 grid grid-cols-3 gap-4 border-t border-on-board/20 pt-4">
            {STUBS.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1">
                <dt className="text-[13px] text-on-board/75">{label}</dt>
                <dd className="m-0 text-[15px] font-semibold leading-[1.3]">{value}</dd>
              </div>
            ))}
          </dl>
        </figcaption>
      </figure>
    </div>
  );
}

/** Below 960px the panel folds into a short photo strip above the form. */
export function AuthPhotoStrip({ photo }: { photo: AuthPhoto | null }) {
  if (!photo) return null;
  return (
    <div className="relative mb-6 h-24 w-full overflow-hidden rounded-ticket bg-sunk min-[960px]:hidden">
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 720px) 424px, 100vw" className="object-cover" />
    </div>
  );
}
