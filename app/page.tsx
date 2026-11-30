import Image from "next/image";
import RouteMap from "./components/RouteMap";
import ContactForm from "./components/ContactForm";
import PlayInView from "./components/PlayInView";
import { Logo } from "./components/Logo";
import { site } from "./site";

const nav = [
  { href: "#about", label: "About" },
  { href: "#companies", label: "Our companies" },
  { href: "#now", label: "Current projects" },
  { href: "#approach", label: "How we work" },
];

/* Simple line icons, 24px grid */
const icons = {
  export: (
    <path d="M4 14v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5" />
  ),
  import: (
    <path d="M4 14v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5" />
  ),
  manufacturing: (
    <path d="M3 20V10l5 3V10l5 3V10l5 3V4h3v16H3Zm4-3h2m4 0h2" />
  ),
  travel: (
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3.5-12.5-2 5-5 2 2-5 5-2Z" />
  ),
};

function Icon({ name, className = "h-6 w-6" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {icons[name]}
    </svg>
  );
}

const sectors: { name: string; icon: keyof typeof icons; href: string }[] = [
  { name: "Export", icon: "export", href: "#export" },
  { name: "Import", icon: "import", href: "#import" },
  { name: "Manufacturing", icon: "manufacturing", href: "#manufacturing" },
  { name: "Tour & Travel", icon: "travel", href: "#travel" },
];

const principles = [
  {
    title: "Rooted in Ethiopia",
    text: "We are an Ethiopian company with Ethiopian management. We know the producers, the regions and the regulations we work with.",
  },
  {
    title: "International standards",
    text: "Each business works to the certifications its market expects, whether that is halal and veterinary certification for food or quality control on the factory floor.",
  },
  {
    title: "Long-term partners",
    text: "We look for suppliers, buyers and investors who want to grow with us over years, not one-off deals.",
  },
  {
    title: "Growth that stays local",
    text: "Each new venture is meant to create jobs and add value inside Ethiopia before products leave the country.",
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      {/* ───────── Header ───────── */}
      <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#" aria-label={`${site.name} home`}>
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 text-[0.95rem] lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-muted transition-colors hover:text-forest">
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-forest px-5 py-2 font-semibold text-white transition-colors hover:bg-ink"
            >
              Contact us
            </a>
          </nav>
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none rounded-full border border-line px-4 py-1.5 text-sm font-medium">
              Menu
            </summary>
            <nav
              aria-label="Main"
              className="absolute right-0 mt-2 grid w-60 gap-1 rounded-xl border border-line bg-white p-2 shadow-xl"
            >
              {[...nav, { href: "#contact", label: "Contact us" }].map((n) => (
                <a key={n.href} href={n.href} className="rounded-lg px-3 py-2 hover:bg-mist">
                  {n.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </header>

      <main id="main">
        {/* ───────── Hero ───────── */}
        <section className="relative isolate overflow-hidden bg-ink text-white">
          <Image
            src="/images/addis-ababa-skyline.jpg"
            alt="The Addis Ababa skyline at sunset"
            fill
            preload
            sizes="100vw"
            className="-z-10 object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />

          <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8 md:pt-28 lg:pt-36">
            <div className="max-w-3xl">
              <p className="flex items-center gap-3 text-[0.95rem] text-gold-soft">
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                {site.legalName}, Addis Ababa
              </p>
              <h1 className="mt-6 font-display text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[5rem]">
                Ethiopian enterprise, built for trade with the world.
              </h1>
              <p className="mt-7 max-w-2xl text-lg text-white/80 sm:text-xl">
                We are a group of Ethiopian companies working in export, import, manufacturing and
                tourism. Each one connects what Ethiopia produces and needs with partners abroad.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#companies"
                  className="rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#f0b53a]"
                >
                  Explore our companies
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Partner with us
                </a>
              </div>
            </div>

            {/* sector quick links */}
            <ul className="mt-20 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md md:mt-28 md:grid-cols-4">
              {sectors.map((s, i) => (
                <li
                  key={s.name}
                  className={`border-white/15 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
                >
                  <a
                    href={s.href}
                    className="group flex items-center gap-3 px-5 py-5 transition-colors hover:bg-white/10 sm:px-6"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-semibold">{s.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── About ───────── */}
        <section id="about" className="bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
                Several companies, one group behind them
              </h2>
              <div className="mt-7 max-w-xl space-y-5 text-lg text-muted">
                <p>
                  AS Business Group PLC is a privately owned Ethiopian holding company based in
                  Addis Ababa. We build and run businesses in sectors where Ethiopia has a real
                  advantage: its farms and livestock, its growing industry, and its history and
                  landscapes.
                </p>
                <p>
                  Every company in the group runs day to day on its own. They share the group&apos;s
                  management, financing and network of partners, so each one can grow faster than
                  it could alone.
                </p>
              </div>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-6 border-t border-line pt-8">
                <div>
                  <dt className="text-sm text-muted">Headquarters</dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-ink">Addis Ababa</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Sectors</dt>
                  <dd className="mt-1 font-display text-xl font-semibold text-ink">
                    Trade, industry, travel
                  </dd>
                </div>
              </dl>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src="/images/addis-ababa-day.jpg"
                  alt="Office towers in central Addis Ababa"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mx-5 -mt-10 rounded-2xl bg-forest p-6 text-white shadow-2xl sm:absolute sm:-bottom-8 sm:right-[-1.5rem] sm:mx-0 sm:mt-0 sm:w-80">
                <p className="font-display text-lg font-semibold leading-snug">
                  Connecting Ethiopian production with markets across Africa, the Middle East and beyond.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Companies ───────── */}
        <section id="companies" className="bg-mist">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
                Our companies
              </h2>
              <p className="max-w-md text-lg text-muted">
                Four lines of business, each with its own team and customers.
              </p>
            </div>

            <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:grid-rows-[24rem_24rem]">
              {/* Export */}
              <article id="export" className="group relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-3xl p-7 text-white sm:p-9 lg:col-span-2">
                <Image
                  src="/images/livestock-herd.jpg"
                  alt="A herder walking with a herd of zebu cattle"
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/50 to-transparent" />
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gold text-ink">
                    <Icon name="export" className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-gold px-3 py-1 text-sm font-semibold text-ink">
                    Operating now
                  </span>
                </div>
                <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
                  AS Export
                </h3>
                <p className="mt-3 max-w-xl text-white/85">
                  Exporting Ethiopian products to international buyers. Our first export line is
                  halal chilled meat and live animals for markets in the Middle East.
                </p>
                <a href="#now" className="mt-5 w-fit font-semibold text-gold-soft underline decoration-gold underline-offset-[6px] hover:text-white">
                  See our export work
                </a>
              </article>

              {/* Tour */}
              <article id="travel" className="group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-3xl p-7 text-white sm:p-9 lg:row-span-2">
                <Image
                  src="/images/tour-lalibela.jpg"
                  alt="A priest at the rock-hewn church of Bete Giyorgis in Lalibela"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent" />
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-gold ring-1 ring-white/20 backdrop-blur">
                  <Icon name="travel" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
                  AS Tour &amp; Travel
                </h3>
                <p className="mt-3 text-white/85">
                  Guided tours across Ethiopia, from Lalibela and the Simien Mountains to Harar and
                  the Danakil, plus flights and hotels for business travellers.
                </p>
                <a
                  href={site.tourUrl}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 w-fit rounded-full bg-white px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-gold"
                >
                  Visit the tour website ↗
                </a>
              </article>

              {/* Import */}
              <article id="import" className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl p-7 text-white sm:p-9">
                <Image
                  src="/images/import-port.jpg"
                  alt="A container ship being loaded by cranes at a port"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/55 to-ink/10" />
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-gold ring-1 ring-white/20 backdrop-blur">
                  <Icon name="import" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">AS Import</h3>
                <p className="mt-2 text-white/85">
                  Sourcing machinery, raw materials and goods that Ethiopian businesses need.
                </p>
              </article>

              {/* Manufacturing */}
              <article id="manufacturing" className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl p-7 text-white sm:p-9">
                <Image
                  src="/images/manufacturing-textile.jpg"
                  alt="A worker folding finished textiles on a factory production line"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/55 to-ink/10" />
                <span className="grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-gold ring-1 ring-white/20 backdrop-blur">
                  <Icon name="manufacturing" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">AS Manufacturing</h3>
                <p className="mt-2 text-white/85">
                  Turning Ethiopian raw materials into finished products, made locally.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ───────── Current projects ───────── */}
        <section id="now" className="relative overflow-hidden bg-ink text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <p className="text-gold">Current project</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">
                Meat and livestock export to the Gulf
              </h2>
              <p className="mt-6 max-w-xl text-lg text-white/75">
                Our export company is supplying halal meat and live animals from Ethiopia&apos;s
                highland and lowland pastures to importers and wholesalers in the Middle East.
              </p>
              <ul className="mt-9 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {[
                  ["Chilled meat", "Goat, lamb and beef carcasses and cuts, shipped by air"],
                  ["Frozen meat", "Carton-packed cuts for longer sea routes"],
                  ["Live animals", "Sheep, goats, cattle and camels, certified for export"],
                ].map(([t, d]) => (
                  <li key={t} className="rounded-2xl border border-white/15 bg-white/[0.04] p-5">
                    <p className="font-display text-lg font-semibold text-gold-soft">{t}</p>
                    <p className="mt-1.5 text-[0.95rem] text-white/70">{d}</p>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-9 inline-block rounded-full bg-gold px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#f0b53a]"
              >
                Request an export quote
              </a>
            </div>
            <PlayInView className="mx-auto w-full max-w-[34rem]">
              <RouteMap />
            </PlayInView>
          </div>
        </section>

        {/* ───────── Approach ───────── */}
        <section id="approach" className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="relative min-h-[26rem] overflow-hidden rounded-3xl">
              <Image
                src="/images/produce-of-ethiopia.jpg"
                alt="Stacked jute sacks stamped Produce of Ethiopia"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
                How we work
              </h2>
              <p className="mt-5 max-w-xl text-lg text-muted">
                The same principles apply in every company we run.
              </p>
              <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
                {principles.map((p) => (
                  <div key={p.title}>
                    <span className="block h-1 w-10 rounded-full bg-gold" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-xl font-semibold text-ink">{p.title}</h3>
                    <p className="mt-2 text-muted">{p.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── Contact ───────── */}
        <section id="contact" className="bg-mist">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
                Work with us
              </h2>
              <p className="mt-5 max-w-md text-lg text-muted">
                Buyers, suppliers, investors and partners: tell us what you have in mind and the right
                company in the group will reply.
              </p>
              <dl className="mt-10 grid gap-6">
                <div>
                  <dt className="text-sm text-muted">Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`} className="text-lg font-semibold text-ink hover:text-emerald">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Phone</dt>
                  <dd>
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-lg font-semibold text-ink hover:text-emerald">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Head office</dt>
                  <dd className="text-lg font-semibold text-ink">{site.address}</dd>
                </div>
              </dl>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(11,38,32,0.35)] sm:p-10">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* ───────── Footer ───────── */}
      <footer className="bg-ink text-white/70">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-xs text-[0.95rem]">
              Ethiopian companies in export, import, manufacturing and tourism.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white">Companies</h3>
            <ul className="mt-4 grid gap-2.5 text-[0.95rem]">
              <li><a href="#export" className="hover:text-white">AS Export</a></li>
              <li><a href="#import" className="hover:text-white">AS Import</a></li>
              <li><a href="#manufacturing" className="hover:text-white">AS Manufacturing</a></li>
              <li>
                <a href={site.tourUrl} target="_blank" rel="noopener" className="hover:text-white">
                  AS Tour &amp; Travel ↗
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Group</h3>
            <ul className="mt-4 grid gap-2.5 text-[0.95rem]">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="hover:text-white">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Contact</h3>
            <ul className="mt-4 grid gap-2.5 text-[0.95rem]">
              <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
              <li><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.phone}</a></li>
              <li>{site.address}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-7xl px-5 py-6 text-sm sm:px-8">© 2026 {site.legalName}. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
