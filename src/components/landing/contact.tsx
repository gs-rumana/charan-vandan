import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Field, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { IconMail, IconMapPin, IconPhone, IconRosetteDiscountCheck } from "@tabler/icons-react";

const Contact = () => {
  return (
    <section className="container mx-auto px-4 mt-20">
      <div className="text-3xl font-heading text-center">
        Be Part of Something Sacred
      </div>
      <div className="text-center mb-6">
        Whether you want to donate, volunteer, or start a campaign, we'd love to
        hear from you.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="text-xl font-heading">
            Join 10,000+ Donors Who Are Making a Difference
          </div>
          <div className="mb-4">
            Every contribution, big or small, carries the power to restore
            faith, feed the hungry, and preserve our heritage for generations to
            come.
          </div>

          <ul className="flex flex-col gap-10 mt-10">
            <li className="flex gap-2 items-center text-2xl">
              <IconRosetteDiscountCheck color={"green"} size={34} />
              100% Verified NGOs
            </li>
            <li className="flex gap-2 items-center text-2xl">
              <IconRosetteDiscountCheck color={"green"} size={34} />
              80G Tax Benefit on Every Donation
            </li>
            <li className="flex gap-2 items-center text-2xl">
              <IconRosetteDiscountCheck color={"green"} size={34} />
              Real-Time Ground Updates
            </li>
            <li className="flex gap-2 items-center text-2xl">
              <IconRosetteDiscountCheck color={"green"} size={34} />
              Secure & Transparent Payments
            </li>
          </ul>
        </div>
        <div>
          <Card className="h-full py-6">
            <CardHeader className="px-6">
              <CardTitle className="text-balance">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-6 px-6">
              <FieldGroup>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="first-name">
                      First name
                    </FieldLabel>
                    <Input
                      id="first-name"
                      placeholder="John"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="last-name">Last name</FieldLabel>
                    <Input
                      id="last-name"
                      placeholder="Doe"
                    />
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="phone">Phone</FieldLabel>
                  <Input
                    id="phone"
                    placeholder="+91 98765 43210"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="message">Message</FieldLabel>
                  <Textarea
                    id="message"
                    placeholder="How can we help you..."
                  />
                </Field>
              </FieldGroup>
              <Button className="w-full cursor-pointer">
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-8 text-center flex items-center flex-wrap gap-5 justify-center">
        <div className="flex gap-4"><IconMapPin /> 2A Sarai Nandan, Sunderpur, Varanasi, UP — 221005</div>
        <div className="flex gap-4"><IconMail /> <a href="mailto:support@charanvandan.com" className="underline">support@charanvandan.com</a></div>
        <div className="flex gap-4"><IconPhone /> <a href="tel:+916390658852" className="underline">+91 63906 58852</a></div>
      </div>
    </section>
  );
};

export default Contact;
