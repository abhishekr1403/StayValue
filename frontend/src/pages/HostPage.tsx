import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  House,
  LoaderCircle,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";
import { BlurFade } from "../components/ui/blur-fade";

const API_URL = `${import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000"}/api/v1/predictions/host`;

const neighbourhoods = [
  "Barking and Dagenham", "Barnet", "Bexley", "Brent", "Bromley",
  "Camden", "City of London", "Croydon", "Ealing", "Enfield",
  "Greenwich", "Hackney", "Hammersmith and Fulham", "Haringey",
  "Harrow", "Havering", "Hillingdon", "Hounslow", "Islington",
  "Kensington and Chelsea", "Kingston upon Thames", "Lambeth",
  "Lewisham", "Merton", "Newham", "Redbridge", "Richmond upon Thames",
  "Southwark", "Sutton", "Tower Hamlets", "Waltham Forest",
  "Wandsworth", "Westminster",
];

const propertyTypes = [
  "Barn", "Boat", "Camper/RV", "Campsite", "Casa particular", "Castle",
  "Cycladic home", "Dome", "Earthen home", "Entire bungalow",
  "Entire cabin", "Entire chalet", "Entire condo", "Entire cottage",
  "Entire guest suite", "Entire guesthouse", "Entire home",
  "Entire home/apt", "Entire loft", "Entire place", "Entire rental unit",
  "Entire serviced apartment", "Entire townhouse", "Entire vacation home",
  "Entire villa", "Farm stay", "Houseboat", "Hut", "Island", "Lighthouse",
  "Private room", "Private room in bed and breakfast",
  "Private room in boat", "Private room in bungalow",
  "Private room in cabin", "Private room in camper/rv",
  "Private room in casa particular", "Private room in castle",
  "Private room in chalet", "Private room in condo",
  "Private room in cottage", "Private room in farm stay",
  "Private room in floor", "Private room in guest suite",
  "Private room in guesthouse", "Private room in home",
  "Private room in hostel", "Private room in houseboat",
  "Private room in hut", "Private room in island",
  "Private room in lighthouse", "Private room in loft",
  "Private room in religious building", "Private room in rental unit",
  "Private room in serviced apartment",
  "Private room in shepherd's hut", "Private room in tiny home",
  "Private room in townhouse", "Private room in treehouse",
  "Private room in vacation home", "Private room in villa",
  "Private room in yurt", "Religious building", "Room in aparthotel",
  "Room in bed and breakfast", "Room in boutique hotel",
  "Room in hostel", "Room in hotel", "Room in rental unit",
  "Room in serviced apartment", "Shared room in bed and breakfast",
  "Shared room in condo", "Shared room in farm stay",
  "Shared room in guesthouse", "Shared room in home",
  "Shared room in hostel", "Shared room in hotel",
  "Shared room in loft", "Shared room in rental unit",
  "Shared room in villa", "Shepherd’s hut", "Tent", "Tiny home", "Tower",
];

const initialForm = {
  neighbourhood_cleansed: "",
  room_type: "Entire home/apt",
  property_type: "",
  accommodates: "2",
  bedrooms: "1",
  beds: "1",
  bathroom_count: "1",
};

interface HostResult {
  predicted_price: number;
  lower_bound: number;
  upper_bound: number;
  currency: string;
}

function HostPage() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState<HostResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    const payload = {
      property: {
        neighbourhood_cleansed: form.neighbourhood_cleansed,
        room_type: form.room_type,
        property_type: form.property_type,
        accommodates: Number(form.accommodates),
        bedrooms: Number(form.bedrooms),
        beds: Number(form.beds),
        bathroom_count: Number(form.bathroom_count),
      },
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.detail || "Unable to generate an estimate. Please try again."
        );
      }

      const data: HostResult = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const currency = (value: number) =>
    new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: result?.currency || "GBP",
      maximumFractionDigits: 2,
    }).format(value);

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
          <span className="hidden text-sm font-medium sm:inline">
            StayValue
          </span>
          <ThemeToggle />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-10">
        <BlurFade delay={0.1} duration={0.5}>
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
            <MapPin size={15} />
            London, United Kingdom
          </div>

          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Set the right price for your stay.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Get an estimated nightly price for your property based on its
            characteristics and comparable London accommodation listings.
          </p>
        </div>

        </BlurFade>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-start">
          <BlurFade delay={0.2} duration={0.5}>
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8"
          >
            <div className="mb-7">
              <div className="mb-3 flex size-11 items-center justify-center rounded-2xl bg-secondary">
                <House size={21} />
              </div>
              <h2 className="text-xl font-semibold">Property details</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Tell us a little about your accommodation.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  London neighbourhood
                </label>
                <select
                  required
                  value={form.neighbourhood_cleansed}
                  onChange={(e) =>
                    updateField("neighbourhood_cleansed", e.target.value)
                  }
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                >
                  <option value="">Select neighbourhood</option>
                  {neighbourhoods.map((name) => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Room type
                </label>
                <select
                  required
                  value={form.room_type}
                  onChange={(e) => updateField("room_type", e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                >
                  <option value="Entire home/apt">Entire home/apt</option>
                  <option value="Private room">Private room</option>
                  <option value="Shared room">Shared room</option>
                  <option value="Hotel room">Hotel room</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Property type
                </label>
                <select
                  required
                  value={form.property_type}
                  onChange={(e) => updateField("property_type", e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                >
                  <option value="">Select property type</option>
                  {propertyTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Accommodates
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    step="1"
                    value={form.accommodates}
                    onChange={(e) => updateField("accommodates", e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Bedrooms
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="1"
                    value={form.bedrooms}
                    onChange={(e) => updateField("bedrooms", e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Beds
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="1"
                    value={form.beds}
                    onChange={(e) => updateField("beds", e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Bathrooms
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="any"
                    value={form.bathroom_count}
                    onChange={(e) =>
                      updateField("bathroom_count", e.target.value)
                    }
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Estimating price...
                </>
              ) : (
                <>
                  Estimate nightly price
                  <ArrowRight size={17} />
                </>
              )}
            </button>

            {error && (
              <p className="mt-4 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                {error}
              </p>
            )}
          </form>
          </BlurFade>

          <div className="space-y-5">
            {result ? (
              <BlurFade delay={0.05} duration={0.6} blur="4px">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <div className="mb-6 flex items-center gap-2 text-sm font-medium text-emerald-600">
                  <CheckCircle2 size={18} />
                  Your estimate is ready
                </div>

                <p className="text-sm text-muted-foreground">
                  Estimated nightly price
                </p>
                <p className="mt-2 text-4xl font-semibold tracking-tight">
                  {currency(result.predicted_price)}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Per night
                </p>

                <div className="my-7 border-t border-border" />

                <h3 className="font-semibold">Estimated price range</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  An empirical range based on historical model errors.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-secondary/70 p-4">
                    <p className="text-xs text-muted-foreground">Lower estimate</p>
                    <p className="mt-2 text-lg font-semibold">
                      {currency(result.lower_bound)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-secondary/70 p-4">
                    <p className="text-xs text-muted-foreground">Upper estimate</p>
                    <p className="mt-2 text-lg font-semibold">
                      {currency(result.upper_bound)}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-xs leading-5 text-muted-foreground">
                  This range is an empirical estimate, not a guaranteed
                  minimum or maximum nightly price.
                </p>
              </div>
              </BlurFade>
            ) : (
              <div className="flex min-h-80 flex-col justify-center rounded-3xl border border-border bg-secondary/40 p-8">
                <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-background">
                  <House size={23} />
                </div>
                <h3 className="text-xl font-semibold">
                  Your pricing estimate starts here.
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Complete your property details to receive an estimated
                  nightly price and an indicative price range.
                </p>
                <div className="mt-7 space-y-3 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={16} /> Property-specific estimate
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={16} /> Indicative price range
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={16} /> Based on London listings
                  </p>
                </div>
              </div>
            )}

            <p className="px-2 text-xs leading-5 text-muted-foreground">
              StayValue provides estimates based on historical London
              accommodation listings. Actual achievable prices may vary
              depending on demand, seasonality, property condition and other
              factors.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default HostPage;
