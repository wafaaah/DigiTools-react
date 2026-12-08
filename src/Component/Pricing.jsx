import useStorePreferences from "../context/useStorePreferences";

const purchaseOptions = [
  {
    title: "One-time",
    detail: "Pay once and keep using your selected digital resource.",
    example: "From $15",
    icon: "↗",
  },
  {
    title: "Monthly",
    detail: "Choose an ongoing tool and manage the products in your cart.",
    example: "From $19 / month",
    icon: "◷",
  },
  {
    title: "Annual",
    detail: "Find yearly access options for tools you use throughout the year.",
    example: "From $99 / year",
    icon: "⌑",
  },
];

const Pricing = () => {
  const { t } = useStorePreferences();

  return (
  <section className="bg-white py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9a765c]">{t("Straightforward options")}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#3d3027] sm:text-4xl">{t("Pick the way you want to work")}</h2>
        <p className="mt-4 leading-7 text-[#74665a]">{t("The collection includes one-time, monthly, and yearly products, so you can choose what fits.")}</p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {purchaseOptions.map((option) => (
          <article key={option.title} className="gradient-option rounded-2xl border border-[#e9dfd3] bg-[#fbf8f4] p-7 shadow-[0_8px_24px_rgba(70,49,32,0.04)] transition hover:-translate-y-1 hover:shadow-lg">
            <span className="gradient-brand flex size-11 items-center justify-center rounded-full text-xl text-white" aria-hidden="true">{option.icon}</span>
            <h3 className="mt-6 text-lg font-semibold text-[#3d3027]">{t(option.title)}</h3>
            <p className="mt-2 min-h-12 text-sm leading-6 text-[#817367]">{t(option.detail)}</p>
            <p className="mt-5 text-sm font-semibold text-[#6f5140]">{t(option.example)}</p>
          </article>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-[#9a8b7d]">
        {t("Prices are based on the current catalog. Payment processing is not connected in this demo.")}
      </p>
    </div>
  </section>
  );
};

export default Pricing;
