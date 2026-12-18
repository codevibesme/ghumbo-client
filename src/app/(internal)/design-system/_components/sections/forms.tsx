import Link from "next/link";
import { Badge, SeatBadge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { RadioCard, RadioCardGroup } from "@/components/ui/radio-card";
import { Select } from "@/components/ui/select";
import { Stepper } from "@/components/ui/stepper";
import { SwitchRow } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Section, Spec } from "../parts";

export function FormsSections() {
  return (
    <>
<Section id="forms" kicker="04 · Forms" title="Inputs" note="Fields are the one place with an outline: a thin border so people see where to type. Wrap any control in <Field> for the label, hint and error; it wires id, aria-invalid and aria-describedby.">
          <div className="grid items-start gap-x-8 gap-y-7 md:grid-cols-3">
            <Field label="Full name">
              <Input defaultValue="Riya Sen" autoComplete="name" />
            </Field>
            <Field label="Email" hint="We send your booking here.">
              <Input type="email" defaultValue="riya.sen@example.com" autoComplete="email" />
            </Field>
            <Field label="Mobile number" hint="Trip updates on WhatsApp.">
              <PhoneInput defaultValue="98300 12345" />
            </Field>
            <Field label="Mobile number" error="Enter a 10-digit mobile number">
              <PhoneInput defaultValue="98300 123" />
            </Field>
            <Field label="Month">
              <Select defaultValue="any">
                <option value="any">Any month</option>
                <option value="jan">January</option>
                <option value="feb">February</option>
                <option value="mar">March</option>
              </Select>
            </Field>
            <Field label="Preferred date">
              <Input placeholder="e.g. Sat 9 Jan" />
            </Field>
            <Field label="Message" optional>
              <Textarea placeholder="Travelling with a child, food preferences, a birthday on the trip…" />
            </Field>
            <Stepper label="Travellers" hint="Max 4 per booking · only 4 left on this date" defaultValue={2} max={4} />
            <Checkbox defaultChecked>
              Ghumbo can WhatsApp me about this trip. I have read the <Link href="/terms">Terms</Link> and{" "}
              <Link href="/privacy">Privacy policy</Link>.
            </Checkbox>
            <Spec label="Radio cards" className="md:col-span-2">
              <RadioCardGroup defaultValue="jan23" aria-label="Departure" className="grid gap-3 sm:grid-cols-2">
                <RadioCard value="jan23">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[16px] font-medium leading-none">Sat 23 Jan</span>
                    <Badge tone="peak">Peak</Badge>
                  </span>
                  <span className="font-mono text-[12px] leading-none text-muted">to Wed 27 Jan 2027</span>
                  <span className="flex items-center gap-2.5">
                    <span className="type-price-s">₹18,499</span>
                    <SeatBadge left={4} />
                  </span>
                </RadioCard>
                <RadioCard value="jan09">
                  <span className="font-mono text-[16px] font-medium leading-none">Sat 09 Jan</span>
                  <span className="font-mono text-[12px] leading-none text-muted">to Wed 13 Jan 2027</span>
                  <span className="flex items-center gap-2.5">
                    <span className="type-price-s">₹16,599</span>
                    <SeatBadge left={9} />
                  </span>
                </RadioCard>
              </RadioCardGroup>
            </Spec>
            <Spec label="Switches">
              <SwitchRow title="Trip updates on WhatsApp" description="Reminders and pickup details." defaultChecked />
              <SwitchRow title="Offers by email" />
            </Spec>
          </div>
        </Section>
    </>
  );
}
