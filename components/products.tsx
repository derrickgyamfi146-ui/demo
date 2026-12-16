import Image from "next/image";
import { formatCedi, products } from "@/lib/site";
import { SectionHeading } from "./section-heading";

export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="bg-card py-20 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading id="products-title" eyebrow="The Collection" title="Our Signature Products" />
        <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {products.map((product) => (
            <li key={product.name} className="group flex flex-col gap-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-medium text-foreground">{product.name}</h3>
                  <p className="shrink-0 text-base text-primary">{formatCedi(product.price)}</p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
              </div>
              <a
                href="#order"
                className="mt-auto self-start border-b border-primary pb-1 text-xs tracking-[0.2em] text-foreground uppercase transition-colors hover:text-primary"
              >
                Order now
                <span className="sr-only">: {product.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
