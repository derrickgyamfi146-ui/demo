import Image from "next/image";
import { Leaf, MapPinned, Truck } from "lucide-react";
import { SectionHeading } from "./section-heading";

const reasons = [
  {
    icon: Leaf,
    title: "100% Natural Ingredients",
    body: "Pure shea, turmeric, rose and baobab sourced from Ghanaian farmers. No harsh chemicals, ever.",
  },
  {
    icon: Truck,
    title: "Same-Day Delivery in Kumasi",
    body: "Order before 2pm and receive your products the very same day, anywhere in Kumasi.",
  },
  {
    icon: MapPinned,
    title: "Nationwide Delivery",
    body: "From Accra to Tamale, we deliver carefully packed orders to every region across Ghana.",
  },
];

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="py-20 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-14 px-5 md:flex-row md:gap-20 md:px-8">
        <div className="relative aspect-[4/5] w-full max-w-sm flex-1 overflow-hidden rounded-b-full bg-muted md:max-w-md">
          <Image
            src="/images/ritual.jpg"
            alt="A glass dropper bottle of natural oil on a wooden tray with eucalyptus leaves"
            fill
            sizes="(min-width: 768px) 448px, 90vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col gap-12">
          <SectionHeading id="why-title" eyebrow="Why Glow Naturals" title="Rooted in nature, delivered with care" align="left" />
          <ul className="flex flex-col gap-10">
            {reasons.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/50 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-2xl font-medium text-foreground">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
