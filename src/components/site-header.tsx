import Image from "next/image";
import { mainSiteUrl } from "@/lib/site";

type NavLink = { label: string; href: string };
type NavItem = NavLink | { label: string; items: NavLink[] };

const main = (path: string) => `${mainSiteUrl}${path}`;

const navItems: NavItem[] = [
  { label: "Home", href: main("/") },
  {
    label: "Why Attend",
    items: [
      { label: "Startup", href: main("/why-attend#startup") },
      { label: "Investor", href: main("/why-attend#investor") },
      { label: "Media", href: main("/why-attend#media") },
      { label: "Partners", href: main("/why-attend#partners") },
    ],
  },
  {
    label: "Agenda",
    items: [
      { label: "Program", href: main("/agenda#program") },
      { label: "Partner", href: main("/agenda#partner") },
      { label: "NTT Connect", href: main("/agenda#ntt-connect") },
      { label: "FAQ", href: main("/agenda#faq") },
    ],
  },
  {
    label: "About NTT",
    items: [
      { label: "Group", href: main("/about#group") },
      { label: "Numbers", href: main("/about#number") },
      { label: "Open Innovation", href: main("/about#innovation") },
    ],
  },
  { label: "Team", href: main("/team") },
  {
    label: "Previous Program",
    items: [
      { label: "NTTSC 2024", href: main("/nsc-2024") },
      { label: "NTTSC 2025", href: main("/nsc-2025") },
    ],
  },
  {
    label: "Infographics",
    items: [
      { label: "2024", href: main("/infographics?year=2024") },
      { label: "2025", href: main("/infographics?year=2025") },
      { label: "2026", href: main("/infographics?year=2026") },
    ],
  },
];

const galleryLink: NavLink = {
  label: "Gallery of 2026",
  href: main("/gallery/2026"),
};

const moreItems: NavLink[] = [
  {
    label: "Contact Us",
    href: "https://wa.me/6281130804004?text=Hello%20NTT%20Startup%20Challenge%2C%20I%20am%20interested%20in%20contacting%20you.%20Please%20let%20me%20know%20how%20we%20can%20connect.",
  },
  { label: "Partner With Us", href: main("/register?type=partner") },
  {
    label: "Subscribe to Our Newsletter",
    href: "mailto:info@ntt-startupchallenge.com?subject=Newsletter%20Subscription",
  },
];

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

// Pure-CSS dropdown: opens on hover and on keyboard focus (focus-within).
const panelClass =
  "invisible absolute top-full z-50 pt-2 opacity-0 transition duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100";
const panelBoxClass =
  "flex min-w-48 flex-col rounded-xl border border-slate-200 bg-white p-2 shadow-[0_18px_40px_rgba(8,41,71,0.12)]";
const panelLinkClass =
  "rounded-lg px-3 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-[var(--ntt-blue)]/5 hover:text-[var(--ntt-blue)] focus-visible:bg-[var(--ntt-blue)]/5 focus-visible:outline-none";
const topLinkClass =
  "inline-flex h-9 w-max items-center justify-center px-4 py-2 text-sm font-medium text-black outline-none focus-visible:ring-[3px] focus-visible:ring-[var(--ntt-blue)]/40";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-[var(--ntt-blue)] bg-white">
      <div className="relative mx-auto flex h-16 items-center justify-between px-4 py-10 xl:px-6">
        <a href={main("/")} className="grow" aria-label="NTT Startup Challenge home">
          <Image
            src="/logo-navbar.webp"
            alt="NTT Startup Challenge Logo"
            width={1500}
            height={1500}
            priority
            className="h-28 w-auto object-contain"
          />
        </a>

        {/* Desktop navigation */}
        <div className="hidden xl:flex xl:items-center xl:gap-6">
          <nav aria-label="Main">
            <ul className="flex list-none items-center gap-1">
              {navItems.map((item) =>
                "href" in item ? (
                  <li key={item.label}>
                    <a href={item.href} className={topLinkClass}>
                      {item.label}
                    </a>
                  </li>
                ) : (
                  <li key={item.label} className="group relative">
                    <button type="button" aria-haspopup="true" className={topLinkClass}>
                      {item.label}
                      <ChevronDown className="relative top-px ml-1 size-3 transition duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                    </button>
                    <div className={`${panelClass} left-0`}>
                      <div className={panelBoxClass}>
                        {item.items.map((link) => (
                          <a key={link.href} href={link.href} className={panelLinkClass}>
                            {link.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={galleryLink.href}
              className="inline-flex min-h-11 min-w-[10rem] items-center justify-center rounded-2xl border border-[var(--ntt-blue)] bg-[var(--ntt-blue)] px-5 py-3 text-center text-[0.95rem] font-semibold text-white shadow-[0_18px_40px_rgba(37,111,184,0.26)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#1c5f9f] motion-reduce:hover:translate-y-0"
            >
              {galleryLink.label}
            </a>
            <div className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border-2 border-[var(--ntt-blue)]/20 bg-white px-4 py-3 text-[0.95rem] font-semibold text-slate-800 shadow-[0_10px_28px_rgba(8,41,71,0.08)] transition-colors hover:border-[var(--ntt-blue)]/40 hover:bg-[var(--ntt-blue)]/5 hover:text-[var(--ntt-blue)]"
              >
                More
                <ChevronDown className="size-4" />
              </button>
              <div className={`${panelClass} right-0`}>
                <div className={`${panelBoxClass} min-w-60`}>
                  {moreItems.map((link) => (
                    <a key={link.href} href={link.href} className={panelLinkClass}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile navigation */}
        <details className="group/mobile xl:hidden">
          <summary
            aria-label="Open navigation menu"
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-[var(--ntt-blue)]/15 bg-white text-[var(--ntt-blue)] shadow-sm hover:bg-[var(--ntt-blue)]/5 [&::-webkit-details-marker]:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute inset-x-0 top-full max-h-[calc(100svh-84px)] overflow-y-auto border-b-4 border-[var(--ntt-blue)] bg-white px-4 pb-6 pt-2 shadow-lg"
          >
            <ul className="flex list-none flex-col">
              {navItems.map((item) =>
                "href" in item ? (
                  <li key={item.label}>
                    <a href={item.href} className="block py-3 font-semibold text-slate-900">
                      {item.label}
                    </a>
                  </li>
                ) : (
                  <li key={item.label} className="py-2">
                    <p className="py-1 font-semibold text-slate-900">{item.label}</p>
                    <div className="flex flex-col border-l-2 border-[var(--ntt-blue)]/20 pl-3">
                      {item.items.map((link) => (
                        <a key={link.href} href={link.href} className="py-2 text-sm text-slate-700">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </li>
                ),
              )}
              <li className="py-2">
                <p className="py-1 font-semibold text-slate-900">More</p>
                <div className="flex flex-col border-l-2 border-[var(--ntt-blue)]/20 pl-3">
                  {moreItems.map((link) => (
                    <a key={link.href} href={link.href} className="py-2 text-sm text-slate-700">
                      {link.label}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
            <a
              href={galleryLink.href}
              className="mt-4 flex min-h-11 items-center justify-center rounded-2xl bg-[var(--ntt-blue)] px-5 py-3 font-semibold text-white"
            >
              {galleryLink.label}
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
