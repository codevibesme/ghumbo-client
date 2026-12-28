import { Ticket } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { TextLink } from "@/components/ui/text-link";
import { DepartureBoard } from "@/features/tours/components/departure-board";
import { InclusionList } from "@/features/tours/components/inclusion-list";
import { ItineraryDay } from "@/features/tours/components/itinerary-day";
import { RouteLine, RouteSpine, RouteSpineItem, RouteSteps, StationRoute } from "@/features/tours/components/route-line";
import { Section, Spec } from "../parts";
import { boardRows } from "../sample-data";
import { icons } from "../specimens";

export function ContentSections() {
  return (
    <>
      <Section id="route" kicker="09 · Route" title="The route line" note="One motif from the logo: open stops, a 3px line, a red last stop. Use it only where it means a journey. Night tone on dark surfaces, muted for cancelled or expired trips.">
        <div className="grid gap-6 md:grid-cols-2">
          <Spec label="<RouteLine> · cards, trip page">
            <div className="ticket-surface px-5 py-5">
              <RouteLine stops={["Howrah", "Vizag", "Araku Valley", "Borra Caves"]} />
            </div>
          </Spec>
          <Spec label="<StationRoute> · the pass, order summary">
            <div className="ticket-surface flex flex-col gap-4 px-5 py-5">
              <StationRoute
                from={<span className="type-h3">Howrah</span>}
                to={<span className="type-h3">Vizag</span>}
              />
              <StationRoute
                tone="muted"
                from={<span className="type-data text-muted">Sat 09 Jan</span>}
                to={<span className="type-data text-muted">Wed 13 Jan</span>}
              />
            </div>
          </Spec>
          <Spec label="Night tone · board, dark cards">
            <div className="on-board rounded-ticket bg-board px-5 py-5">
              <RouteLine tone="night" stops={["Kolkata", "Kolaghat", "Tajpur", "New Digha"]} />
            </div>
          </Spec>
          <Spec label="Muted tone · cancelled or expired">
            <div className="ticket-surface px-5 py-5">
              <RouteLine tone="muted" stops={["Kolkata", "Godkhali", "Sajnekhali"]} />
            </div>
          </Spec>
        </div>
        <Spec label="<RouteSteps> · how it works, booking steps (vertical on phones)">
          <RouteSteps steps={["Pick a trip.", "Pack a bag.", "We'll handle the rest."]} />
        </Spec>
      </Section>

      <Section id="content" kicker="10 · Content" title="Itinerary, inclusions, empty state" note="Days sit on a <RouteSpine>, one stop per day, the last one red. Only optional paid extras get “Add-on”; meals you buy yourself get “Pay direct”. Included items carry no tag.">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <RouteSpine>
            <RouteSpineItem>
              <ItineraryDay
                day="Day 01"
                date="Sat 09 Jan"
                title="Howrah to the coast on the Coromandel"
                activities={[
                  { time: "14:25", title: "Meet at Howrah station", note: "Find your trip lead 45 minutes before departure." },
                  { time: "15:10", title: "12841 Coromandel Express to Visakhapatnam", note: "AC 3-tier berths, bedding provided." },
                  { time: "19:30", title: "Dinner on the train", payDirect: true },
                ]}
                stay="Overnight on the Coromandel (AC 3-tier berth)"
              />
            </RouteSpineItem>
            <RouteSpineItem last>
              <ItineraryDay
                day="Day 02"
                date="Sun 10 Jan"
                title="Vizag: ropeway, submarine and a Beach Road sunset"
                activities={[
                  { time: "04:20", title: "Arrive Visakhapatnam and straight to bed", note: "Your room is held from the night before." },
                  { time: "10:30", title: "Kailasagiri hilltop and ropeway", note: "The long view over the bay." },
                  { time: "13:00", title: "Andhra lunch", note: "Rice, pappu, gongura pickle." },
                ]}
                meals="Breakfast, lunch"
                stay="APTDC Haritha Yatri Nivas, Vizag"
              />
            </RouteSpineItem>
          </RouteSpine>
          <div className="flex flex-col gap-8">
            <InclusionList
              title="Included"
              kind="included"
              items={[
                { title: "AC 3-tier trains both ways", note: "Coromandel Express, Howrah to Visakhapatnam and back." },
                { title: "Vistadome seat to Araku", note: "On the 58501 from Visakhapatnam." },
                { title: "2 hotel nights, twin sharing", note: "Haritha Yatri Nivas, Vizag, and Haritha Hill Resort Mayuri, Araku." },
              ]}
            />
            <InclusionList
              title="Not included"
              kind="excluded"
              items={[
                { title: "Food on the trains", note: "Meals and snacks on the Coromandel both ways." },
                { title: "Getting to Howrah", note: "Your own travel to the station and home from it." },
              ]}
            />
            <EmptyState
              icon={<Ticket size={24} aria-hidden />}
              title="No past trips yet"
              action={
                <Button asChild variant="secondary" size="m">
                  <Link href="/trips">Find a trip →</Link>
                </Button>
              }
            >
              Your past trips show up here after you get back.
            </EmptyState>
          </div>
        </div>
      </Section>

      <Section id="surfaces" kicker="11 · Surfaces" title="Departure board and icons" note="Night card, one per page. The next departure flips in once as split-flap tiles (static for reduced motion); rows below are mono dates and prices, with a seat note only at 6 or fewer.">
        <DepartureBoard title="Leaving soon" action={<TextLink href="/trips" tone="board">All trips →</TextLink>} rows={boardRows} />
        <Spec label="Icons · lucide-react · 1.75 stroke (set app-wide) · 16 / 20 / 24 · currentColor">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-11">
            {icons.map(([name, Icon]) => (
              <div key={name} className="ticket-surface flex flex-col items-center gap-2 px-1.5 py-3.5">
                <Icon size={24} aria-hidden />
                <span className="font-mono text-[11px] text-muted">{name}</span>
              </div>
            ))}
          </div>
        </Spec>
      </Section>
    </>
  );
}
