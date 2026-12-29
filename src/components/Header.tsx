"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FOCUS_META, FORM_LABEL, HAS_VIALS, PRODUCTS, coverImage, type Focus, type Form } from "@/lib/products";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/constants";
import { useStore } from "@/lib/store";
import { LogoOnNavy } from "./Logo";
import Modal from "./Modal";
import { ProductPhoto } from "./ProductPhoto";
import SearchDialog from "./SearchDialog";
import { CartIcon, ChevronDown, CloseIcon, MenuIcon, SearchIcon, WhatsAppIcon } from "./icons";

const AREAS = Object.keys(FOCUS_META) as Focus[];
// Picture tiles at the top of the menus: pens and vials when both are sold, otherwise two best sellers.
const TILES = HAS_VIALS
  ? (["pen", "vial"] as Form[]).map((f) => ({
      href: `/shop?format=${f}`,
      label: FORM_LABEL[f].many,
      product: PRODUCTS.find((p) => p.form === f)!,
    }))
  : PRODUCTS.filter((p) => p.featured)
      .slice(0, 2)
      .map((p) => ({ href: `/shop/${p.id}`, label: p.name, product: p }));

const HELP = [
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact us" },
  { href: "/delivery", label: "Delivery and returns" },
  ...(HAS_VIALS ? [{ href: "/calculator", label: "Concentration calculator" }] : []),
  { href: "/about", label: "About us" },
];

type Menu = "shop" | "help";

export default function Header() {
  const { cartCount, openCart } = useStore();
  const [menu, setMenu] = useState<Menu | null>(null);
  const [panel, setPanel] = useState<"nav" | "search" | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const close = () => setMenu(null);
  const closePanel = () => setPanel(null);
  const navLink = "flex h-11 items-center rounded-control px-3 hover:bg-navy-line";

  const menuButton = (key: Menu, label: string) => (
    <button
      aria-expanded={menu === key}
      aria-controls={`menu-${key}`}
      onClick={() => setMenu((m) => (m === key ? null : key))}
      className={`${navLink} gap-1 ${menu === key ? "bg-navy-line" : ""}`}
    >
      {label}
      <ChevronDown width={16} height={16} className={`transition-transform ${menu === key ? "rotate-180" : ""}`} />
    </button>
  );

  return (
    <header className="on-navy sticky top-0 z-50 bg-navy-deep text-white">
      <div className="shell flex h-16 items-center gap-2 lg:h-[4.75rem]">
        <Link href="/" className="shrink-0" onClick={close}>
          <LogoOnNavy />
        </Link>

        <nav ref={navRef} aria-label="Main" className="ml-6 hidden items-center gap-1 text-base font-semibold lg:flex">
          <div className="relative">
            {menuButton("shop", "Shop")}
            {menu === "shop" && (
              <div
                id="menu-shop"
                className="absolute left-0 top-full mt-3 grid w-[44rem] grid-cols-[1fr_1fr] gap-8 rounded-card bg-white p-6 text-ink shadow-[0_24px_60px_-12px_rgb(13_24_45/0.35)]"
                style={{ animation: "pop-in 0.16s ease both" }}
              >
                <div>
                  <p className="mb-3 font-semibold">{HAS_VIALS ? "By format" : "Best sellers"}</p>
                  <div className="grid grid-cols-2 gap-3">
                    {TILES.map((t) => (
                      <Link key={t.href} href={t.href} onClick={close} className="group">
                        <ProductPhoto src={coverImage(t.product)} alt="" form={t.product.form} sizes="160px" className="aspect-square rounded-control" />
                        <span className="mt-2 block font-medium leading-snug group-hover:underline">{t.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-1 font-semibold">By research area</p>
                  <ul>
                    {AREAS.map((a) => (
                      <li key={a}>
                        <Link href={`/shop?area=${a}`} onClick={close} className="-mx-2 flex min-h-10 items-center rounded-md px-2 text-ink-soft hover:bg-wash hover:text-ink">
                          {FOCUS_META[a].title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/shop" onClick={close} className="link mt-3 inline-block">
                    All {PRODUCTS.length} products
                  </Link>
                </div>
              </div>
            )}
          </div>
          <Link href="/#deals" onClick={close} className={`${navLink} text-gold`}>Best value</Link>
          <Link href="/coa" onClick={close} className={navLink}>Lab results (COAs)</Link>
          <Link href="/reviews" onClick={close} className={navLink}>Reviews</Link>
          <div className="relative">
            {menuButton("help", "Help")}
            {menu === "help" && (
              <ul
                id="menu-help"
                className="absolute left-0 top-full mt-3 w-64 rounded-card bg-white p-2 text-ink shadow-[0_24px_60px_-12px_rgb(13_24_45/0.35)]"
                style={{ animation: "pop-in 0.16s ease both" }}
              >
                {HELP.map((h) => (
                  <li key={h.href}>
                    <Link href={h.href} onClick={close} className="flex min-h-11 items-center rounded-md px-3 hover:bg-wash">{h.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </nav>

        <div className="ml-auto flex items-center">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mr-2 hidden h-11 items-center gap-2 rounded-control px-3 font-semibold hover:bg-navy-line xl:flex"
          >
            <WhatsAppIcon width={18} height={18} />
            {WHATSAPP_DISPLAY}
          </a>
          <IconButton label="Search" onClick={() => setPanel("search")}>
            <SearchIcon width={22} height={22} />
          </IconButton>
          <IconButton label={`Open cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`} onClick={() => openCart()}>
            <CartIcon width={23} height={23} />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-bold text-navy-deep">
                {cartCount}
              </span>
            )}
          </IconButton>
          <IconButton label="Menu" onClick={() => setPanel("nav")} className="-mr-2 lg:hidden">
            <MenuIcon width={24} height={24} />
          </IconButton>
        </div>
      </div>

      {panel === "search" && <SearchDialog onClose={closePanel} />}

      {panel === "nav" && (
        <Modal label="Menu" onClose={closePanel} className="m-0 ml-auto h-dvh w-[min(22rem,88vw)] bg-white">
          <div className="flex min-h-full flex-col" style={{ animation: "fade-in 0.2s ease both" }}>
            <div className="flex h-16 items-center justify-between border-b border-line pl-5 pr-2">
              <p className="font-display text-lg font-bold">Menu</p>
              <button onClick={closePanel} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center">
                <CloseIcon />
              </button>
            </div>
            <nav aria-label="Mobile" className="px-5 py-4">
              <div className="grid grid-cols-2 gap-3">
                {TILES.map((t) => (
                  <Link key={t.href} href={t.href} onClick={closePanel}>
                    <ProductPhoto src={coverImage(t.product)} alt="" form={t.product.form} sizes="160px" className="aspect-[5/4] rounded-control" />
                    <span className="mt-1.5 block font-semibold leading-snug">{t.label}</span>
                  </Link>
                ))}
              </div>
              <ul className="mt-4 border-b border-line pb-3">
                {AREAS.map((a) => (
                  <li key={a}>
                    <Link href={`/shop?area=${a}`} onClick={closePanel} className="flex min-h-11 items-center">{FOCUS_META[a].title}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/shop" onClick={closePanel} className="flex min-h-11 items-center font-semibold">All products</Link>
                </li>
              </ul>
              <ul className="pt-3">
                {[{ href: "/#deals", label: "Best value sizes" }, { href: "/coa", label: "Lab results (COAs)" }, { href: "/reviews", label: "Reviews" }, ...HELP].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={closePanel} className="flex min-h-11 items-center">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto p-5 pt-0">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
                <WhatsAppIcon width={20} height={20} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </Modal>
      )}
    </header>
  );
}

function IconButton({
  label,
  onClick,
  className = "",
  children,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button onClick={onClick} aria-label={label} className={`relative flex h-11 w-11 items-center justify-center rounded-control hover:bg-navy-line ${className}`}>
      {children}
    </button>
  );
}
