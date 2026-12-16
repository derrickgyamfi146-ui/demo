import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { contact } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-12 pb-20 md:px-8 md:pt-20 md:pb-32">
      <div className="flex flex-col items-center gap-14 md:flex-row md:gap-20">
        <div className="flex flex-1 flex-col items-center gap-8 text-center md:items-start md:text-left">
          <p
            className="animate-rise text-xs tracking-[0.3em] text-primary uppercase"
            style={{ animationDelay: "0ms" }}
          >
            Handmade in Kumasi, Ghana
          </p>
          <h1
            className="animate-rise font-serif text-6xl leading-none font-medium text-balance text-foreground sm:text-7xl lg:text-8xl"
            style={{ animationDelay: "120ms" }}
          >
            Glow Starts <em className="font-normal text-primary">Here</em>
          </h1>
          <p
            className="animate-rise max-w-md text-lg leading-relaxed text-pretty text-muted-foreground"
            style={{ animationDelay: "240ms" }}
          >
            Pure, natural skincare crafted from Ghana&apos;s finest shea, turmeric, rose and
            baobab. Gentle rituals for skin that glows from within.
          </p>
          <div
            className="animate-rise flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href={contact.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm tracking-widest text-background uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-primary px-8 py-4 text-sm tracking-widest text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div
          className="animate-rise relative w-full max-w-sm flex-1 md:max-w-md"
          style={{ animationDelay: "200ms" }}
        >
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-primary/60" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-muted">
            <Image
              src="/images/hero.jpg"
              alt="A Ghanaian woman with radiant, glowing skin"
              fill
              priority
              sizes="(min-width: 768px) 448px, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
