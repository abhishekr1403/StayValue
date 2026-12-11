
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  LoaderCircle,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";
import { BlurFade } from "../components/ui/blur-fade";

const API_URL = `${import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000"}/api/v1/predictions/traveler`;

interface PredictionResult {
  advertised_price: number;
  predicted_price: number;
  price_ratio: number;
  comparison: string;
  currency: string;
}

const initialForm = {
  advertised_price: "",
  neighbourhood_cleansed: "",
  room_type: "Entire home/apt",
  property_type: "",
  accommodates: "2",
  bedrooms: "1",
  beds: "1",
  bathroom_count: "1",
};

const propertyTypes = [
  "Barn",
  "Boat",
  "Camper/RV",
  "Campsite",
  "Casa particular",
  "Castle",
  "Cycladic home",
  "Dome",
  "Earthen home",
  "Entire bungalow",
  "Entire cabin",
  "Entire chalet",
  "Entire condo",
  "Entire cottage",
  "Entire guest suite",
  "Entire guesthouse",
  "Entire home",
  "Entire home/apt",
  "Entire loft",
  "Entire place",
  "Entire rental unit",
  "Entire serviced apartment",
  "Entire townhouse",
  "Entire vacation home",
  "Entire villa",
  "Farm stay",
  "Houseboat",
  "Hut",
  "Island",
  "Lighthouse",
  "Private room",
  "Private room in bed and breakfast",
  "Private room in boat",
  "Private room in bungalow",
  "Private room in cabin",
  "Private room in camper/rv",
  "Private room in casa particular",
  "Private room in castle",
  "Private room in chalet",
  "Private room in condo",
  "Private room in cottage",
  "Private room in farm stay",
  "Private room in floor",
  "Private room in guest suite",
  "Private room in guesthouse",
  "Private room in home",
  "Private room in hostel",
  "Private room in houseboat",
  "Private room in hut",
  "Private room in island",
  "Private room in lighthouse",
  "Private room in loft",
  "Private room in religious building",
  "Private room in rental unit",
  "Private room in serviced apartment",
  "Private room in shepherd's hut",
  "Private room in tiny home",
  "Private room in townhouse",
  "Private room in treehouse",
  "Private room in vacation home",
  "Private room in villa",
  "Private room in yurt",
  "Religious building",
  "Room in aparthotel",
  "Room in bed and breakfast",
  "Room in boutique hotel",
  "Room in hostel",
  "Room in hotel",
  "Room in rental unit",
  "Room in serviced apartment",
  "Shared room in bed and breakfast",
  "Shared room in condo",
  "Shared room in farm stay",
  "Shared room in guesthouse",
  "Shared room in home",
  "Shared room in hostel",
  "Shared room in hotel",
  "Shared room in loft",
  "Shared room in rental unit",
  "Shared room in villa",
  "Shepherd’s hut",
  "Tent",
  "Tiny home",
  "Tower",
];

function TravellerPage() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateField = (field: keyof typeof initialForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    const payload = {
      advertised_price: Number(form.advertised_price),
      property: {
        neighbourhood_cleansed: form.neighbourhood_cleansed.trim(),
        room_type: form.room_type,
        property_type: form.property_type.trim(),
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
        throw new Error("Unable to generate the estimate. Please check your details.");
      }

      const data: PredictionResult = await response.json();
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
  };

  const comparison = result?.comparison.toLowerCase() ?? "";
  const isAbove = comparison.includes("above");
  const isBelow = comparison.includes("below");

  const difference = result
    ? result.advertised_price - result.predicted_price
    : 0;

  const percentageDifference =
    result && result.predicted_price !== 0
      ? (difference / result.predicted_price) * 100
      : 0;

  const statusStyle = isAbove
    ? "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300"
    : isBelow
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
      : "border-sky-500/20 bg-sky-500/10 text-sky-700 dark:text-sky-300";

  const StatusIcon = isAbove
    ? TrendingUp
    : isBelow
      ? TrendingDown
      : CheckCircle2;

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold">
          <ArrowLeft size={19} />
          StayValue
        </Link>

        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">Traveller</span>
          <ThemeToggle />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 pb-24 pt-10">
        <BlurFade delay={0.1} duration={0.5}>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground">
              <MapPin size={15} />
              London accommodation
            </span>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Is this stay worth the price?
            </h1>

            <p className="mt-5 leading-8 text-muted-foreground">
              Enter the advertised nightly price and accommodation details.
              StayValue will compare the price with its estimated value.
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={0.2} duration={0.5}>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-12 max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors duration-300 sm:p-10"
          >
            <div>
              <h2 className="text-xl font-semibold">Accommodation details</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Tell us a little about the property.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  Advertised nightly price (£)
                </label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={form.advertised_price}
                  onChange={(e) => updateField("advertised_price", e.target.value)}
                  placeholder="e.g. 250"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  London neighbourhood
                </label>
                <select
                  required
                  value={form.neighbourhood_cleansed}
                  onChange={(e) => updateField("neighbourhood_cleansed", e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                >
                  <option value="">Select a London neighbourhood</option>
                  {[
                    "Barking and Dagenham",
                    "Barnet",
                    "Bexley",
                    "Brent",
                    "Bromley",
                    "Camden",
                    "City of London",
                    "Croydon",
                    "Ealing",
                    "Enfield",
                    "Greenwich",
                    "Hackney",
                    "Hammersmith and Fulham",
                    "Haringey",
                    "Harrow",
                    "Havering",
                    "Hillingdon",
                    "Hounslow",
                    "Islington",
                    "Kensington and Chelsea",
                    "Kingston upon Thames",
                    "Lambeth",
                    "Lewisham",
                    "Merton",
                    "Newham",
                    "Redbridge",
                    "Richmond upon Thames",
                    "Southwark",
                    "Sutton",
                    "Tower Hamlets",
                    "Waltham Forest",
                    "Wandsworth",
                    "Westminster",
                  ].map((area) => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Room type
                </label>
                <select
                  value={form.room_type}
                  onChange={(e) => updateField("room_type", e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                >
                  <option>Entire home/apt</option>
                  <option>Private room</option>
                  <option>Shared room</option>
                  <option>Hotel room</option>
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
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {(
                [
                  ["accommodates", "Guests accommodated", 1, 1],
                  ["bedrooms", "Bedrooms", 0, 1],
                  ["beds", "Beds", 0, 1],
                  ["bathroom_count", "Bathrooms", 0, "any"],
                ] as const
              ).map(([field, label, minimum, step]) => (
                <div key={field}>
                  <label className="mb-2 block text-sm font-medium">
                    {label}
                  </label>
                  <input
                    type="number"
                    min={minimum}
                    step={step}
                    required
                    value={form[field]}
                    onChange={(e) => updateField(field, e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>
              ))}
            </div>

            {error && (
              <p className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-9 flex w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Comparing prices...
                </>
              ) : (
                <>
                  Compare Accommodation Price
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
        </BlurFade>


        {result && (
          <BlurFade delay={0.05} duration={0.6} blur="4px">
            <section className="mx-auto mt-10 max-w-3xl">
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <div className="border-b border-border px-7 py-6 sm:px-10">
                  <p className="text-sm font-medium text-muted-foreground">
                    YOUR PRICE COMPARISON
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <h2 className="text-2xl font-semibold tracking-tight">
                      Price assessment
                    </h2>

                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${statusStyle}`}
                    >
                      <StatusIcon size={16} />
                      {result.comparison}
                    </span>
                  </div>
                </div>

                <div className="grid gap-5 p-7 sm:grid-cols-2 sm:p-10">
                  <div className="rounded-xl border border-border bg-background p-6">
                    <p className="text-sm text-muted-foreground">
                      Advertised nightly price
                    </p>
                    <p className="mt-3 text-3xl font-semibold tracking-tight">
                      £{result.advertised_price.toFixed(2)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
                    <p className="text-sm text-muted-foreground">
                      Estimated nightly price
                    </p>
                    <p className="mt-3 text-3xl font-semibold tracking-tight">
                      £{result.predicted_price.toFixed(2)}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      StayValue model estimate
                    </p>
                  </div>

                  <div className="rounded-xl bg-secondary/60 p-6 sm:col-span-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      Difference from estimated price
                    </p>

                    <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <p className="text-2xl font-semibold">
                        {difference > 0 ? "+" : difference < 0 ? "−" : ""}
                        £{Math.abs(difference).toFixed(2)}
                      </p>

                      <p className="text-sm text-muted-foreground">
                        {difference > 0
                          ? `${percentageDifference.toFixed(1)}% above estimate`
                          : difference < 0
                            ? `${Math.abs(percentageDifference).toFixed(1)}% below estimate`
                            : "Same as the estimate"}
                      </p>
                    </div>

                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-border">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isAbove
                            ? "bg-amber-500"
                            : isBelow
                              ? "bg-emerald-500"
                              : "bg-sky-500"
                        }`}
                        style={{
                          width: `${Math.min(Math.abs(percentageDifference), 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-border px-7 py-5 sm:px-10">
                  <p className="text-sm leading-6 text-muted-foreground">
                    This estimate is a pricing reference based on London
                    accommodation listing data. It is not a guaranteed market
                    price. Actual prices may vary depending on property
                    characteristics and market conditions.
                  </p>
                </div>
              </div>
            </section>
          </BlurFade>
        )}
      </section>
      <Footer />
    </main>
  );
}

export default TravellerPage;
