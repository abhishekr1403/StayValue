
import {
  ArrowLeft,
  ArrowRight,
  Search,
  House,
  ChartNoAxesCombined,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";
import { BlurFade } from "../components/ui/blur-fade";

const features = [
  {
    icon: Search,
    title: "For travellers",
    description:
      "Compare an advertised nightly accommodation price against an estimated price to make a more informed booking decision.",
    link: "/traveller",
    action: "Explore Traveller",
  },
  {
    icon: House,
    title: "For property hosts",
    description:
      "Get an estimated nightly price for your accommodation using its location and property characteristics.",
    link: "/host",
    action: "Explore Host",
  },
];

function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={17} />
          Back to home
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-sm font-medium">StayValue</span>
          <ThemeToggle />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-10">
        {/* Introduction */}
        <BlurFade delay={0.1} duration={0.6}>
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              <MapPin size={15} />
              Focused on London
            </div>

            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Making accommodation pricing clearer.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              StayValue helps travellers and accommodation hosts understand
              nightly prices through data-driven estimates.
            </p>
          </div>
        </BlurFade>

        {/* About StayValue */}
        <div className="mx-auto mt-20 grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-center">
          <BlurFade inView delay={0.1} duration={0.5}>
            <div>
              <p className="mb-4 text-sm font-medium text-muted-foreground">
                ABOUT STAYVALUE
              </p>

              <h2 className="text-3xl font-semibold tracking-tight">
                A clearer perspective on accommodation prices.
              </h2>

              <p className="mt-5 leading-7 text-muted-foreground">
                Finding or setting an accommodation price can be challenging.
                Travellers want to understand whether a listed price is
                reasonable, while hosts need a useful starting point when
                deciding what to charge.
              </p>

              <p className="mt-4 leading-7 text-muted-foreground">
                StayValue brings both experiences together in one simple
                platform, using machine learning to estimate nightly
                accommodation prices across London.
              </p>
            </div>
          </BlurFade>

          <BlurFade inView delay={0.25} duration={0.5}>
            <div className="rounded-3xl border border-border bg-card p-8 sm:p-10">
              <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-secondary">
                <ChartNoAxesCombined size={24} />
              </div>

              <h3 className="text-xl font-semibold">
                Powered by data and machine learning
              </h3>

              <p className="mt-4 leading-7 text-muted-foreground">
                StayValue uses historical London accommodation listing data
                and a trained machine learning model to produce estimated
                nightly prices based on property characteristics.
              </p>

              <div className="mt-7 flex items-start gap-3 border-t border-border pt-6">
                <ShieldCheck
                  size={20}
                  className="mt-0.5 shrink-0 text-muted-foreground"
                />
                <p className="text-sm leading-6 text-muted-foreground">
                  Estimates are intended as decision-support references.
                  They are not guaranteed booking prices or predictions of
                  actual host revenue.
                </p>
              </div>
            </div>
          </BlurFade>
        </div>

        {/* Two experiences */}
        <div className="mx-auto mt-24 max-w-5xl">
          <BlurFade inView delay={0.1} duration={0.5}>
            <div className="mb-10 text-center">
              <p className="mb-3 text-sm font-medium text-muted-foreground">
                TWO EXPERIENCES
              </p>

              <h2 className="text-3xl font-semibold tracking-tight">
                One platform, two perspectives.
              </h2>

              <p className="mt-3 text-muted-foreground">
                Choose the experience that suits your needs.
              </p>
            </div>
          </BlurFade>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <BlurFade
                  key={feature.title}
                  inView
                  delay={0.2 + index * 0.15}
                  duration={0.5}
                  className="h-full"
                >
                  <div className="h-full rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-secondary">
                      <Icon size={23} />
                    </div>

                    <h3 className="text-xl font-semibold">
                      {feature.title}
                    </h3>

                    <p className="mt-3 min-h-20 leading-7 text-muted-foreground">
                      {feature.description}
                    </p>

                    <Link
                      to={feature.link}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium transition-all hover:gap-3"
                    >
                      {feature.action}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </BlurFade>
              );
            })}
          </div>
        </div>

        {/* Final call to action */}
        <BlurFade inView delay={0.1} duration={0.6}>
          <div className="mx-auto mt-24 max-w-4xl rounded-3xl bg-secondary/50 px-6 py-12 text-center sm:px-12">
            <h2 className="text-3xl font-semibold tracking-tight">
              Make your next pricing decision with more clarity.
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-muted-foreground">
              Explore accommodation price estimates for London, whether
              you're planning a stay or managing a property.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/traveller"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Explore as Traveller
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/host"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                Estimate as Host
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </BlurFade>
      </section>

      <Footer />
    </main>
  );
}

export default AboutPage;
