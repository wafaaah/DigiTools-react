import useStorePreferences from "../context/useStorePreferences";

const ExploreProduct = ({ user }) => {
  const { t } = useStorePreferences();

  return (
  <section className="cta-gradient px-4 py-16 text-center text-white sm:px-6 sm:py-20">
    <div className="mx-auto max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e7cdb5]">{t("Make your next move")}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t("Your next great idea starts with the right tool.")}</h2>
      <p className="mx-auto mt-4 max-w-xl leading-7 text-[#eadbcb]">
        {t("Browse the collection, find your fit, and build a workflow that feels like yours.")}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#products" className="gradient-soft rounded-full px-6 py-3 text-sm font-semibold text-[#4c3a2f] shadow-md transition hover:brightness-105">
          {t("Explore the collection")}
        </a>
        {!user && (
          <a href="#/login" className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            {t("Sign in to purchase")}
          </a>
        )}
      </div>
    </div>
  </section>
  );
};

export default ExploreProduct;
