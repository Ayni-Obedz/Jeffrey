import { useEffect, useState, type ReactNode } from "react";
import { navLinks } from "../data/content";
import { usePastHero } from "../hooks/usePastHero";

const items = [...navLinks, { to: "#contact", label: "Contact" }];
const ids = items.map((i) => i.to.replace("#", ""));

const ICONS: Record<string, ReactNode> = {
  home: (
    <>
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </>
  ),
  about: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  services: (
    <>
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </>
  ),
  work: (
    <>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </>
  ),
  career: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </>
  ),
  company: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" />
    </>
  ),
  analytics: (
    <>
      <path d="M3 3v18h18" />
      <path d="M18 17V9M13 17V5M8 17v-3" />
    </>
  ),
  contact: (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  dot: <circle cx="12" cy="12" r="3" />,
};
ICONS.history = ICONS.career;

function Icon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICONS[name] ?? ICONS.dot}
    </svg>
  );
}

function useActive() {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return active;
}

export default function FloatingNav() {
  const visible = usePastHero();
  const active = useActive();
  const [open, setOpen] = useState(true);

  return (
    <nav
      aria-label="Quick navigation"
      inert={!visible}
      className={`fixed inset-x-0 bottom-3 z-50 flex justify-center px-2 transition-all duration-300 sm:bottom-5 sm:px-4 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="flex max-w-full items-center">
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/10 bg-ink/90 text-white/80 shadow-lg shadow-black/20 backdrop-blur-xl transition-all duration-500 hover:bg-accent hover:text-ink active:scale-95 md:h-14 md:w-14 ${
            open ? "mr-2" : "mr-0"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="currentColor"
            aria-hidden
          >
            <circle cx="7" cy="7" r="2" />
            <circle cx="17" cy="7" r="2" />
            <circle cx="7" cy="17" r="2" />
            <circle cx="17" cy="17" r="2" />
          </svg>
        </button>

        <div
          inert={!open}
          className={`grid min-w-0 transition-[grid-template-columns,opacity] duration-500 ease-[cubic-bezier(.76,0,.24,1)] ${
            open ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0"
          }`}
        >
          <div className="min-w-0 overflow-x-auto [scrollbar-width:none]">
            <ul className="flex w-max items-center gap-1 rounded-full border border-white/10 bg-ink/90 p-1.5 backdrop-blur-xl">
              {items.map((item) => {
                const isActive = active === item.to.replace("#", "");
                return (
                  <li key={item.to} className="shrink-0">
                    <a
                      href={item.to}
                      aria-label={item.label}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-2.5 py-2.5 text-sm font-medium transition sm:px-4 md:px-5 md:py-3 md:text-base ${
                        isActive
                          ? "border-white bg-white text-ink"
                          : "border-white/10 bg-white/[0.06] text-white/70 hover:bg-accent hover:text-ink"
                      }`}
                    >
                      <Icon name={item.label.toLowerCase()} />
                      <span className="hidden sm:inline">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}





// Floating Navbar when the page is scrolled.
// import { navLinks } from "../data/content";
// import { usePastHero } from "../hooks/usePastHero";

// const items = [...navLinks, { to: "#contact", label: "Contact" }];

// export default function FloatingNav() {
//   const visible = usePastHero();

//   return (
//     <nav
//       aria-label="Quick navigation"
//       inert={!visible}
//       className={`fixed inset-x-0 bottom-3 z-50 flex justify-center px-2 transition-all duration-300 sm:bottom-5 sm:px-4 ${
//         visible
//           ? "translate-y-0 opacity-100"
//           : "pointer-events-none translate-y-6 opacity-0"
//       }`}
//     >
//       <ul className="flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-white/10 bg-ink/90 p-1 shadow-lg shadow-black/20 backdrop-blur-xl sm:gap-1 sm:p-1.5">
//         {items.map((item) => (
//           <li key={item.to} className="shrink-0">
//             <a
//               href={item.to}
//               className="block whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-medium text-white/70 transition hover:bg-accent hover:text-ink active:bg-accent active:text-ink sm:px-3 sm:text-xs md:px-4 md:py-2.5 md:text-sm"
//             >
//               {item.label}
//             </a>
//           </li>
//         ))}
//       </ul>
//     </nav>
//   );
// }



