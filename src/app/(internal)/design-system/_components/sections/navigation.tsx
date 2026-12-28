import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Badge, SeatBadge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeader } from "@/components/ui/section-header";
import { RoundStamp, Stamp } from "@/components/ui/stamp";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TextLink } from "@/components/ui/text-link";
import { ChipsDemo } from "../demos";
import { Section, Spec } from "../parts";

export function NavigationSections() {
  return (
    <>
<Section id="navigation" kicker="05 · Navigation" title="Chips, tabs, accordion, breadcrumb" note="Chips are pills with no outline: tint by default, ink when active. Sentence case, never mono caps.">
          <div className="grid items-start gap-x-12 gap-y-8 md:grid-cols-2">
            <Spec label="Filter chips · default / active / removable">
              <ChipsDemo />
            </Spec>
            <Spec label="Tabs">
              <Tabs defaultValue="upcoming">
                <TabsList aria-label="My trips">
                  <TabsTrigger value="upcoming">Upcoming (1)</TabsTrigger>
                  <TabsTrigger value="past">Past (2)</TabsTrigger>
                </TabsList>
                                <TabsContent value="upcoming" className="pt-4 type-small text-muted">Vizag and Araku Valley, Sat 09 Jan.</TabsContent>
                <TabsContent value="past" className="pt-4 type-small text-muted">Two past trips.</TabsContent>
              </Tabs>
            </Spec>
            <Spec label="Breadcrumb">
              <Breadcrumb items={[{ label: "Trips", href: "/trips" }, { label: "Andhra Pradesh", href: "/destinations/andhra-pradesh" }, { label: "Vizag and Araku Valley" }]} />
            </Spec>
            <Spec label="Section header">
              <SectionHeader kicker="Leaving soon" title="Next four departures" action={<TextLink href="/trips">All trips →</TextLink>} />
            </Spec>
            <Spec label="Accordion · one open" className="md:col-span-2">
              <Accordion defaultValue="after">
                <AccordionItem value="after" question="Is the train to the start point included?">
                  Every trip starts and ends in Kolkata. For Shantiniketan, Odisha and Vizag–Araku, the train from Howrah and
                  back is included.
                </AccordionItem>
                <AccordionItem value="solo" question="What does twin sharing mean?">
                  Two people to a room. Couples share one room and each pays the adult price. Solo travellers share with someone of the same gender.
                </AccordionItem>
              </Accordion>
            </Spec>
          </div>
        </Section>

<Section id="status" kicker="06 · Status" title="Status and labels" note="Status is plain text with a small dot. Red only for hurry and errors. No seat count above 6: SeatBadge renders nothing (the 9 below is invisible on purpose).">
          <div className="grid gap-x-8 gap-y-7 md:grid-cols-3">
            <Spec label="Seats · <SeatBadge left={n} /> · 9, 4, 1, 0">
              <div className="flex flex-wrap gap-2">
                <SeatBadge left={9} />
                <SeatBadge left={4} />
                <SeatBadge left={1} />
                <SeatBadge left={0} />
              </div>
            </Spec>
            <Spec label="Trip flags">
              <div className="flex flex-wrap gap-2">
                <Badge tone="peak">Peak</Badge>
                <Badge tone="pick">Ghumbo pick</Badge>
                              </div>
            </Spec>
            <Spec label="Itinerary tags">
              <div className="flex flex-wrap gap-2">
                <Badge tone="tint">Add-on · from ₹450</Badge>
                <Badge tone="dashed">Pay direct · ≈ ₹250</Badge>
              </div>
            </Spec>
            <Spec label="Booking status · My trips, booking detail">
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                <Badge tone="open">Confirmed · paid in full</Badge>
                <Badge tone="few">Payment pending</Badge>
                <Badge tone="muted">Travelled</Badge>
                <Badge tone="muted">Expired · not paid</Badge>
                <Badge tone="muted">Cancelled · refunded</Badge>
              </div>
            </Spec>
            <Spec label="Labels S · flat, on photos and in cards">
              <div className="flex flex-wrap items-center gap-5 py-2">
                <Stamp tone="amber">Confirming</Stamp>
                <Stamp tone="green">Booked</Stamp>
                <Stamp>Peak dates</Stamp>
              </div>
            </Spec>
            <Spec label="Labels M · round">
              <div className="flex items-center gap-7 py-2">
                <Stamp size="m">Sold out</Stamp>
                <RoundStamp top="You're going" middle="09 Jan" bottom="GH-09JAN-4821" />
              </div>
            </Spec>
          </div>
        </Section>
    </>
  );
}
