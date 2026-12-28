import { X } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { authCaption, authPhoto } from "@/features/auth/auth-photo";
import { AuthArt } from "@/features/auth/components/auth-art";

/*
 * Sign-in and OTP: a split screen. Left, the form column with the Route g logo
 * large above it; right (960px and up), a full-bleed photo with its caption.
 * Phones get a 64px bar with a close button; the sign-in page adds a short
 * photo strip (the code step has none, as on the canvas). No footer.
 */
export default async function AuthLayout({ children }: LayoutProps<"/">) {
  const [caption, photo] = await Promise.all([authCaption(), authPhoto()]);

  return (
    <div className="grid flex-1 min-[960px]:grid-cols-2">
      <div className="flex flex-col px-4 md:px-6">
        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col">
          <header className="-mx-4 flex h-16 items-center gap-2 px-4 md:mx-0 md:h-auto md:pt-10 md:px-0">
            <Link href="/" aria-label="Ghumbo home" className="mr-auto inline-flex min-h-11 items-center">
              <Logo className="w-[150px] md:w-[220px]" />
            </Link>
            <Link
              href="/"
              aria-label="Close"
              className="inline-flex size-11 items-center justify-center rounded-full bg-passport-tint text-ink md:hidden"
            >
              <X size={20} strokeWidth={1.75} aria-hidden />
            </Link>
          </header>
          <main className="flex flex-col pb-10 pt-6 md:my-auto md:pb-16 md:pt-12">
            {children}
          </main>
        </div>
      </div>
      <AuthArt photo={photo} place={caption.place} region={caption.region} />
    </div>
  );
}
