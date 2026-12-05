import type { Metadata } from "next";
import { NotificationsView } from "./_components/notifications-view";

export const metadata: Metadata = {
  title: "Notifications",
  robots: { index: false, follow: false },
};

// The bell's page (canvas NInAppM). Mobile reaches it from the header bell; desktop uses the panel.
export default function NotificationsPage() {
  return (
    <main className="page-container flex flex-1 flex-col gap-4 pt-6 pb-10 md:max-w-[760px] md:gap-6 md:pt-12 md:pb-24">
      <NotificationsView />
    </main>
  );
}
