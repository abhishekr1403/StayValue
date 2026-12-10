import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  TrendingUp,
  ShieldCheck,
  House,
  Search,
  Menu,
  X,
} from "lucide-react";

import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";
import { TextAnimate } from "../components/ui/text-animate";
import { BlurFade } from "../components/ui/blur-fade";

const experiences = [
  {
    icon: Search,
    title: "Travelling to London?",
    description:
      "Compare an accommodation's advertised nightly price with our estimated price before making your decision.",
    action: "Explore as Traveller",
    href: "/traveller",
  },
  {
    icon: House,
    title: "Hosting in London?",
    description:
      "Get a data-informed nightly price estimate for your accommodation using its property details.",
    action: "Estimate as Host",
    href: "/host",
  },
];

const steps = [
  {
    number: "01",
    title: "Enter property details",
    description:
      "Provide a few details about the accommodation, such as its location, room type and capacity.",
  },
  {
    number: "02",
    title: "Get an estimate",
    description:
      "Our machine learning model estimates a nightly accommodation price using London listing data.",
  },
  {
    number: "03",
    title: "Make an informed decision",
    description:
      "Use the estimate as a helpful reference when comparing or setting a nightly price.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      {/* Navigation */}
      <header className="relative z-20 mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-6 lg:px-10">
        <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 text-xl font-semibold tracking-tight">
          <House size={25} strokeWidth={1.8} />
          StayValue
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-9 text-sm text-muted-foreground md:flex">
          <Link to="/" className="text-foreground transition-colors hover:text-primary">Home</Link>
          <Link to="/traveller" className="transition-colors hover:text-foreground">Traveller</Link>
          <Link to="/host" className="transition-colors hover:text-foreground">Host</Link>
          <Link to="/about" className="transition-colors hover:text-foreground">About</Link>
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <ThemeToggle />

          <Link
            to="/traveller"
            className="hidden items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg md:flex"
          >
            Get Started <ArrowRight size={16} />
          </Link>

          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-border md:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`${menuOpen ? "flex" : "hidden"} mt-5 w-full flex-col gap-1 border-t border-border pt-4 md:hidden`}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setMenuOpen(false);
              document.querySelector<HTMLButtonElement>('button[aria-controls="mobile-navigation"]')?.focus();
            }
          }}
        >
          {[
            { label: "Home", to: "/" },
            { label: "Traveller", to: "/traveller" },
            { label: "Host", to: "/host" },
            { label: "About", to: "/about" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/traveller"
            onClick={() => setMenuOpen(false)}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
          >
            Get Started <ArrowRight size={16} />
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative px-6 pt-12 text-center lg:px-10 lg:pt-16">
        <div className="relative z-10 mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-sm text-muted-foreground shadow-sm">
            <MapPin size={15} className="text-primary" />
            Focused on London
          </span>

          <h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-7xl">
            <TextAnimate
              as="span"
              animation="blurInUp"
              by="word"
              duration={0.6}
              once
            >
              Find a stay that's
            </TextAnimate>

            <br />

            <TextAnimate
              as="span"
              animation="blurInUp"
              by="word"
              duration={0.6}
              delay={0.3}
              className="text-muted-foreground"
              once
            >
              right for you.
            </TextAnimate>
          </h1>

          <BlurFade delay={0.5} duration={0.6} >
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              Compare London accommodation prices with intelligent estimates.
              Make more informed decisions, whether you're booking a stay or
              setting your nightly price.
            </p>
          </BlurFade>

          <BlurFade delay={0.7} duration={0.5}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/traveller"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-auto"
              >
                Explore as Traveller
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="/host"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-border bg-card/60 px-7 py-4 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:w-auto"
              >
                Estimate as Host
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </BlurFade>
        </div>

        {/* London hero image */}
        <BlurFade delay={0.9} duration={0.8}>
          <div className="relative mx-auto mt-12 max-w-7xl overflow-hidden rounded-2xl sm:mt-16">
            <div
              className="h-[300px] bg-cover bg-center sm:h-[430px] lg:h-[540px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=2200&q=85')",
              }}
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-background/15 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/30 to-transparent" />
          </div>
        </BlurFade>
      </section>

      {/* How it works */}
      <BlurFade inView delay={0.1} duration={0.5}>
          <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Simple by design
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                How StayValue works
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                A straightforward way to understand accommodation pricing in London.
              </p>
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {steps.map((step, index) => (
                  <BlurFade
                    key={step.number}
                    inView
                    delay={0.1 + index * 0.12}
                    duration={0.5}
                    className="h-full"
                  >
                    <div className="border-t border-border pt-6">
                      <span className="text-sm font-medium text-muted-foreground">
                        {step.number}
                      </span>

                      <h3 className="mt-5 text-xl font-semibold">
                        {step.title}
                      </h3>

                      <p className="mt-3 leading-7 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </BlurFade>
                ))}
            </div>
          </section>
      </BlurFade>

      {/* Choose experience */}
        <section className="bg-secondary/60 px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">

            <BlurFade inView delay={0.1} duration={0.5}>
              <div className="max-w-2xl">
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Your experience
                </p>

                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  What brings you to StayValue?
                </h2>
              </div>
            </BlurFade>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {experiences.map((item, index) => {
                const Icon = item.icon;

                return (
                  <BlurFade
                    key={item.title}
                    inView
                    delay={0.2 + index * 0.15}
                    duration={0.5}
                    className="h-full"
                  >
                    <article className="group h-full rounded-2xl border border-border bg-background p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-10">
                      <div className="flex size-12 items-center justify-center rounded-xl bg-secondary">
                        <Icon size={23} />
                      </div>

                      <h3 className="mt-7 text-2xl font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-4 max-w-md leading-7 text-muted-foreground">
                        {item.description}
                      </p>

                      <a
                        href={item.href}
                        className="mt-8 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-muted-foreground"
                      >
                        {item.action}
                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </a>
                    </article>
                  </BlurFade>
                );
              })}
            </div>
          </div>
        </section>

      {/* Why StayValue */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <BlurFade inView delay={0.1} duration={0.6}>
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  A clearer perspective
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  More clarity in every pricing decision.
                </h2>
                <p className="mt-5 max-w-lg leading-8 text-muted-foreground">
                  StayValue uses machine learning and London accommodation listing
                  data to provide useful price estimates. It's a reference to help
                  you make more informed decisions, not a guaranteed market price.
                </p>
              </div>

              <div className="space-y-7">
                <div className="flex gap-4">
                  <ShieldCheck className="mt-1 shrink-0" size={23} />
                  <div>
                    <h3 className="font-semibold">Transparent estimates</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Understand estimates as helpful pricing references.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="mt-1 shrink-0" size={23} />
                  <div>
                    <h3 className="font-semibold">London-focused data</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Estimates built around London accommodation listings.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <TrendingUp className="mt-1 shrink-0" size={23} />
                  <div>
                    <h3 className="font-semibold">Practical pricing guidance</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Useful context for comparing or estimating nightly prices.
                    </p>
                  </div>
                </div>
              </div>
            </div>
        </BlurFade>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

export default App;
