"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { contact, formatCedi, products } from "@/lib/site";

const fieldClass =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-ring/30 focus:outline-none";
const labelClass = "text-xs tracking-[0.2em] text-muted-foreground uppercase";

export function OrderForm() {
  const [productName, setProductName] = useState(products[0].name);
  const [quantity, setQuantity] = useState(1);

  const selected = products.find((p) => p.name === productName) ?? products[0];
  const total = selected.price * quantity;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();

    const message = [
      "Hello Glow Naturals, I would like to place an order.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Product: ${selected.name} (${formatCedi(selected.price)})`,
      `Quantity: ${quantity}`,
      `Total: ${formatCedi(total)}`,
    ].join("\n");

    const url = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      id="order"
      onSubmit={handleSubmit}
      aria-labelledby="order-title"
      className="flex flex-col gap-6 rounded-lg bg-card p-6 md:p-10"
    >
      <div className="flex flex-col gap-2">
        <h3 id="order-title" className="font-serif text-3xl font-medium text-foreground">
          Place an order
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Fill in your details and we&apos;ll confirm your order on WhatsApp.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="order-name" className={labelClass}>
          Full name
        </label>
        <input
          id="order-name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          placeholder="e.g. Ama Mensah"
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="order-phone" className={labelClass}>
          Phone number
        </label>
        <input
          id="order-phone"
          name="phone"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          pattern="^\+?[0-9 ]{9,16}$"
          title="Enter a valid phone number, e.g. 055 123 4567"
          placeholder="e.g. 055 123 4567"
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-6 sm:flex-row">
        <div className="flex flex-1 flex-col gap-2">
          <label htmlFor="order-product" className={labelClass}>
            Product
          </label>
          <select
            id="order-product"
            name="product"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className={fieldClass}
          >
            {products.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name} — {formatCedi(p.price)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2 sm:w-32">
          <label htmlFor="order-quantity" className={labelClass}>
            Quantity
          </label>
          <input
            id="order-quantity"
            name="quantity"
            type="number"
            required
            min={1}
            max={20}
            step={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.min(20, Math.max(1, Math.floor(Number(e.target.value) || 1))))}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="flex items-baseline justify-between border-t border-border pt-6">
        <span className={labelClass}>Estimated total</span>
        <span className="font-serif text-3xl text-foreground" aria-live="polite">
          {formatCedi(total)}
        </span>
      </div>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm tracking-widest text-background uppercase transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <Send className="size-4" aria-hidden="true" />
        Send order via WhatsApp
      </button>
    </form>
  );
}
