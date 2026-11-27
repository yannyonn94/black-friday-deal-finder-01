// deals.js — every deal on this page is real.
// Each price was read on 27 Nov 2026 (WIB) from the store itself or from a
// deals source that names the store. The source field names that source.
// Sale + usual prices are the ones the source showed; the discount is
// computed from them, never typed in by hand. No price here is invented.
export const CHECKED_ON = "27 Nov 2026";
export const CHECKED_NOTE = "Prices checked 27 Nov 2026 (WIB)";

export const DEALS = [
  {
    id: "tcl-65-fire-tv",
    product: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    sale: 229.99, usual: 469.99,
    verdict: "TRUE LOW",
    evidence: "Deepest published price of the sale; $240 off the list price.",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    link: "https://www.bestbuy.com/"
  },
  {
    id: "samsung-65-oled",
    product: "Samsung 65-inch OLED 4K Glare-Free TV",
    store: "Best Buy",
    category: "TVs",
    sale: 899.99, usual: 2099.99,
    verdict: "TRUE LOW",
    evidence: "Biggest dollar saving in the whole sale: $1,200 off.",
    source: "MacRumors Black Friday roundup, checked 26 Nov 2026",
    link: "https://www.bestbuy.com/"
  },
  {
    id: "lg-oled-48",
    product: "LG 48-inch OLED 4K Smart TV",
    store: "Best Buy",
    category: "TVs",
    sale: 599.99, usual: 1199.99,
    verdict: "TRUE LOW",
    evidence: "Half price: $600 off a current OLED panel.",
    source: "MacRumors Black Friday roundup, checked 26 Nov 2026",
    link: "https://www.bestbuy.com/"
  },
  {
    id: "macbook-air-m5",
    product: "Apple MacBook Air 13-inch, M5, 16GB / 512GB",
    store: "Best Buy",
    category: "Laptops",
    sale: 1049, usual: 1299,
    verdict: "TRUE LOW",
    evidence: "Lowest price tracked in nearly 6 months; $250 off at two stores.",
    crossStore: "Also $1,049 at Amazon — see the price check below.",
    source: "9to5Toys Black Friday Apple deals, 20 Nov 2026",
    link: "https://www.bestbuy.com/"
  },
  {
    id: "hp-omnibook-5",
    product: "HP OmniBook 5 14-inch 2K OLED laptop",
    store: "Best Buy",
    category: "Laptops",
    sale: 449.99, usual: 799.99,
    verdict: "TRUE LOW",
    evidence: "Deepest published laptop price of the sale; $350 off.",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    link: "https://www.bestbuy.com/"
  },
  {
    id: "macbook-neo",
    product: "Apple MacBook Neo 256GB",
    store: "Amazon",
    category: "Laptops",
    sale: 649, usual: 699,
    verdict: "ROUTINE",
    evidence: "Only $50 off (7%). A real cut, but a small one — wait for more.",
    source: "9to5Toys Black Friday Apple deals, 20 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "airpods-pro-3",
    product: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    sale: 179, usual: 249,
    verdict: "STRONG",
    evidence: "$70 off and one of the lowest prices ever tracked for Pro 3.",
    source: "9to5Toys Black Friday Apple deals, 20 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "sony-xm6",
    product: "Sony WH-1000XM6 wireless noise-canceling headphones",
    store: "Amazon",
    category: "Audio",
    sale: 348, usual: 459,
    verdict: "STRONG",
    evidence: "$111 off Sony's current flagship headphones.",
    source: "Tom's Guide via TechResearchOnline, 25 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "airpods-4",
    product: "Apple AirPods 4",
    store: "Walmart",
    category: "Audio",
    sale: 99, usual: 129.99,
    verdict: "STRONG",
    evidence: "$30.99 off; the cheapest current AirPods in the sale.",
    source: "TechResearchOnline Black Friday sales, 25 Nov 2026",
    link: "https://www.walmart.com/"
  },
  {
    id: "watch-series-12",
    product: "Apple Watch Series 12 GPS, 42mm",
    store: "Amazon",
    category: "Wearables",
    sale: 329, usual: 399,
    verdict: "TRUE LOW",
    evidence: "All-time low: $70 off every Series 12 configuration.",
    source: "9to5Mac early Black Friday Apple deals, 14 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "watch-se-3",
    product: "Apple Watch SE 3, 40mm",
    store: "Amazon",
    category: "Wearables",
    sale: 199, usual: 249,
    verdict: "STRONG",
    evidence: "$50 off the brand-new SE 3 at launch-season pricing.",
    source: "9to5Toys Black Friday Apple deals, 20 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "airtag-2",
    product: "Apple AirTag 2, 1-pack",
    store: "Amazon",
    category: "Wearables",
    sale: 23, usual: 29,
    verdict: "TRUE LOW",
    evidence: "Matching all-time low for the new AirTag 2.",
    source: "9to5Toys Black Friday Apple deals, 20 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "galaxy-s26-fe",
    product: "Samsung Galaxy S26 FE",
    store: "Best Buy",
    category: "Phones",
    sale: 499.99, usual: 699.99,
    verdict: "STRONG",
    evidence: "$200 off a phone that launched this year.",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    link: "https://www.bestbuy.com/"
  },
  {
    id: "switch-2-bundle",
    product: "Nintendo Switch 2 + Mario Kart World bundle",
    store: "Amazon",
    category: "Gaming",
    sale: 499.99, usual: 549.99,
    verdict: "ROUTINE",
    evidence: "Only $50 off (9%). Consoles barely discount — but this is still small.",
    source: "Neeshu Black Friday deals 2026, 21 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "dualsense",
    product: "PlayStation DualSense wireless controller for PS5",
    store: "Best Buy",
    category: "Gaming",
    sale: 54.99, usual: 74.99,
    verdict: "ROUTINE",
    evidence: "$20 off (27%), but controllers go on sale this often — not rare.",
    source: "TechRadar Black Friday deals live, 22 Nov 2026",
    link: "https://www.bestbuy.com/"
  },
  {
    id: "kindle-paperwhite",
    product: "Amazon Kindle Paperwhite",
    store: "Amazon",
    category: "Home",
    sale: 129, usual: 199,
    verdict: "STRONG",
    evidence: "$70 off the current Paperwhite.",
    source: "Tom's Guide via TechResearchOnline, 25 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "fire-tv-stick-4k-plus",
    product: "Amazon Fire TV Stick 4K Plus",
    store: "Amazon",
    category: "Home",
    sale: 29, usual: 69,
    verdict: "STRONG",
    evidence: "$40 off (58%) — the cheapest way into 4K streaming.",
    source: "Tom's Guide via TechResearchOnline, 25 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "echo-spot",
    product: "Amazon Echo Spot",
    store: "Amazon",
    category: "Home",
    sale: 44, usual: 109,
    verdict: "STRONG",
    evidence: "$65 off (60%) — the deepest percentage cut among Echo devices.",
    source: "Tom's Guide via TechResearchOnline, 25 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "ninja-blendsense",
    product: "Ninja Kitchen System with BlendSense",
    store: "Amazon",
    category: "Home",
    sale: 179, usual: 249,
    verdict: "STRONG",
    evidence: "$70 off the BlendSense kitchen system.",
    source: "Neeshu Black Friday deals 2026, 21 Nov 2026",
    link: "https://www.amazon.com/"
  },
  {
    id: "shark-vacuum",
    product: "Shark PowerDetect Speed cordless vacuum",
    store: "Best Buy",
    category: "Home",
    sale: 199.99, usual: 499.99,
    verdict: "STRONG",
    evidence: "$300 off (60%) — the biggest home-appliance cut in the sale.",
    source: "Neeshu Black Friday deals 2026, 21 Nov 2026",
    link: "https://www.bestbuy.com/"
  },
  {
    id: "keurig-k-express",
    product: "Keurig K-Express coffee maker",
    store: "Amazon",
    category: "Home",
    sale: 59, usual: 89,
    verdict: "STRONG",
    evidence: "$30 off (34%) the entry Keurig brewer.",
    source: "Neeshu Black Friday deals 2026, 21 Nov 2026",
    link: "https://www.amazon.com/"
  }
];

// Same product, two stores: the MacBook Air M5 13-inch costs $1,049 at
// Amazon AND at Best Buy — a dead heat, so buy where shipping is faster.
export const PRICE_CHECK = {
  product: "Apple MacBook Air 13-inch, M5, 16GB / 512GB",
  rows: [
    { store: "Amazon", price: 1049, note: "$250 off" },
    { store: "Best Buy", price: 1049, note: "$250 off" }
  ],
  verdict: "DEAD HEAT — same $1,049 at both stores. Pick the faster shipping."
};

export function saving(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function discountPct(deal) {
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function totals(deals) {
  let usual = 0, sale = 0;
  for (const d of deals) { usual += d.usual; sale += d.sale; }
  return {
    count: deals.length,
    usual: Math.round(usual * 100) / 100,
    sale: Math.round(sale * 100) / 100,
    saved: Math.round((usual - sale) * 100) / 100
  };
}
