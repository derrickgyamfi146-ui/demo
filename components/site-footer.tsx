import { contact } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-center md:flex-row md:px-8 md:text-left">
        <p className="font-serif text-xl text-foreground">
          Glow <span className="italic text-primary">Naturals</span>
        </p>
        <p className="text-sm text-muted-foreground">
          {contact.location} · {contact.phoneDisplay} · Natural skincare, made in Ghana
        </p>
      </div>
    </footer>
  );
}
