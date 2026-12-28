import { DestinationCard, DestinationTicket } from "@/features/destinations/components/destination-card";
import { DepartureChooser } from "@/features/tours/components/departure-picker";
import { TourCard, TourCompactCard, TourListCard } from "@/features/tours/components/tour-cards";
import { Section, Spec } from "../parts";
import { departures, tours } from "../sample-data";

const cdn = "https://cdn.ghumbo.com/catalog/destinations";

export function TicketsSections() {
  return (
    <>
      <Section id="tickets" kicker="07 · Cards" title="Trip and destination cards" note="No frame, no tear. The whole card is one link: photo, condensed title, the route strip (from, one via, to), then next date and price. A seat note only at 6 or fewer.">
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          <TourCard tour={tours.vizag} />
          <TourCard tour={tours.kolkata} />
          <TourCard tour={tours.sundarbansSoldOut} />
        </div>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <Spec label="List card · desktop" className="hidden flex-1 md:flex">
            <TourListCard tour={tours.coast} />
          </Spec>
          <Spec label="Compact card · phone">
            <TourCompactCard tour={tours.digha} className="w-full max-w-[358px]" />
          </Spec>
        </div>
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          <Spec label="Destination · home">
            <DestinationTicket
              href="/destinations/andhra-pradesh"
              name="Andhra Pradesh"
              blurb="Vizag's beaches, the Vistadome up to Araku and coffee country in the Eastern Ghats."
              badge="Live · 2 trips"
              image={{ src: `${cdn}/andhra-pradesh/01-araku-valley.jpg`, alt: "Araku Valley" }}
              facts={[
                { label: "Best time", value: "Oct – Feb" },
                { label: "Days", value: "5 – 6" },
                { label: "From", value: "Howrah", wide: true },
              ]}
              priceLabel="2 trips · from, per person"
              price="₹16,599"
              cta="See Andhra Pradesh trips"
            />
          </Spec>
          <Spec label="Destination · list">
            <DestinationCard
              href="/destinations/odisha"
              name="Odisha"
              blurb="Puri, Konark, Chilika and the pine hills of Daringbadi."
              tripCount={3}
              image={{ src: `${cdn}/odisha/01-konark-sun-temple.jpg`, alt: "Konark Sun Temple" }}
            />
          </Spec>
        </div>
      </Section>

      <Section id="decide" kicker="08 · Decide" title="Departure picker and the pass" note="The pass is the only ticket on a screen: station route across the top, perforation, then price and the one primary. Seat squares appear only at 6 or fewer: ink = open, hairline = taken; the caption repeats the count.">
        <DepartureChooser
          departures={departures}
          from="Howrah"
          to="Vizag"
          bookHref="/trips/vizag-araku-valley/book"
          defaultId="2027-01-23"
        />
      </Section>
    </>
  );
}
