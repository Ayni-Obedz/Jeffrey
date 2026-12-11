// CONTACT SECTION
import { site, socials } from "../data/content";
import PixelEarth from "./PixelEarth";


export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden py-28"
    >
      <PixelEarth className="absolute inset-0 -z-10 h-full w-full opacity-60" ring={false} tiles={false} />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink to-transparent"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight md:text-7xl">
          Let's talk about your growth opportunity.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-white/70">
          Tell me what you are working on and I will reply with the best way
          to move forward.
        </p>

        <a
          href={`mailto:${site.email}`}
          className={`mt-10 inline-block rounded-full bg-accent px-8 py-4 font-semibold text-ink transition hover:bg-white hover:scale-105 motion-reduce:transition-none`}
        >
          <p className="">Let's Talk</p>
        </a>

        <ul className="mt-10 flex flex-wrap justify-center gap-4">
          {socials.map((s) => {
            const Icon = s.icon;

            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={s.label}
                  title={s.label}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-xl transition hover:border-leaf hover:bg-leaf hover:text-ink"
                >
                  <Icon />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

