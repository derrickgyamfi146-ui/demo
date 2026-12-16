import { Star } from "lucide-react";
import { SectionHeading } from "./section-heading";

const reviews = [
  {
    name: "Ama",
    place: "Asokwa, Kumasi",
    quote: "The Shea Glow Cream is everything. My skin has never felt this soft, and it arrived the same afternoon!",
  },
  {
    name: "Kwesi",
    place: "Accra",
    quote: "I use the Turmeric Soap every morning. My dark spots have faded and delivery to Accra was quick and neat.",
  },
  {
    name: "Akosua",
    place: "Bantama, Kumasi",
    quote: "The Baobab Oil smells divine and leaves a beautiful glow. It feels like a spa day at home.",
  },
];

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-muted py-20 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading id="reviews-title" eyebrow="Kind Words" title="Loved by our customers" />
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.name}>
              <figure className="flex h-full flex-col gap-6 rounded-lg bg-card p-8 md:p-10">
                <div className="flex gap-1 text-primary" aria-label="5 out of 5 stars" role="img">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="flex-1 font-serif text-xl leading-relaxed text-foreground italic">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="flex flex-col gap-1">
                  <span className="text-sm tracking-[0.2em] text-foreground uppercase">{review.name}</span>
                  <span className="text-sm text-muted-foreground">{review.place}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
