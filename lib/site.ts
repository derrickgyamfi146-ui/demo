export const contact = {
  phoneDisplay: "+233 55 123 4567",
  phoneHref: "tel:+233551234567",
  whatsappNumber: "233551234567",
  whatsappHref: "https://wa.me/233551234567",
  location: "Adum, Kumasi",
  hours: "Mon–Sat, 8am–6pm",
};

export type Product = {
  name: string;
  price: number;
  description: string;
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    name: "Shea Glow Cream",
    price: 85,
    description: "Whipped raw shea butter for deep, all-day moisture and a soft natural sheen.",
    image: "/images/product1.jpg",
    imageAlt: "A hand holding an open jar of rich white shea cream",
  },
  {
    name: "Turmeric Face Soap",
    price: 40,
    description: "Gentle cold-process bar that brightens and evens tone with every wash.",
    image: "/images/product2.jpg",
    imageAlt: "Hands holding a stack of handmade natural soap bars",
  },
  {
    name: "Rose Water Toner",
    price: 60,
    description: "Pure distilled rose water to refresh, balance and calm the skin.",
    image: "/images/product3.jpg",
    imageAlt: "A rose-tinted glass dropper bottle beside a rose quartz roller",
  },
  {
    name: "Baobab Body Oil",
    price: 95,
    description: "Cold-pressed baobab oil rich in vitamins for supple, glowing skin.",
    image: "/images/product4.jpg",
    imageAlt: "An amber glass dropper bottle of body oil on a wooden stand",
  },
];

export function formatCedi(amount: number) {
  return `GH₵${amount}`;
}
