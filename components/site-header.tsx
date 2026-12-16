import { Phone } from "lucide-react";
import { contact } from "@/lib/site";

const links = [
  { href: "#products", label: "Products" },
  { href: "#why", label: "Why Us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <a href="#top" className="font-serif text-2xl tracking-wide text-foreground">
          Glow <span className="italic text-primary">Naturals</span>
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-10 text-sm tracking-widest uppercase text-muted-foreground">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={contact.phoneHref}
          className="flex items-center gap-2 rounded-full border border-primary/50 px-4 py-2 text-sm text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <Phone className="size-4" aria-hidden="true" />
          <span className="sr-only md:not-sr-only">Call us</span>
        </a>
      </div>
    </header>
  );
}
