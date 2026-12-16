import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/lib/site";
import { OrderForm } from "./order-form";
import { SectionHeading } from "./section-heading";

const details = [
  { icon: Phone, label: "Phone", value: contact.phoneDisplay, href: contact.phoneHref },
  { icon: MapPin, label: "Location", value: contact.location },
  { icon: Clock, label: "Hours", value: contact.hours },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 md:flex-row md:gap-20 md:px-8">
        <div className="flex flex-1 flex-col gap-10">
          <SectionHeading id="contact-title" eyebrow="Visit or Order" title="We'd love to hear from you" align="left" />
          <p className="max-w-md leading-relaxed text-muted-foreground">
            Visit our shop in the heart of Kumasi, give us a call, or send a quick message on
            WhatsApp. We reply fast.
          </p>
          <dl className="flex flex-col gap-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/50 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <dt className="text-xs tracking-[0.2em] text-muted-foreground uppercase">{label}</dt>
                  <dd className="text-lg text-foreground">
                    {href ? (
                      <a href={href} className="transition-colors hover:text-primary">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 self-stretch rounded-full border border-primary px-8 py-4 text-sm tracking-widest text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground sm:self-start"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
        <div className="flex-1">
          <OrderForm />
        </div>
      </div>
    </section>
  );
}
