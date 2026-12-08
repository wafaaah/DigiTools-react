import useStorePreferences from "../context/useStorePreferences";

const RatingCard = () => {
  const { t } = useStorePreferences();

  return (
    <div className="border-y border-[#e9dfd3] bg-[#f4ece3]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#dfd2c4] px-4 py-2 text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
        <div className="px-4 py-5">
          <p className="text-sm font-semibold text-[#4c3a2f]">{t("Curated with care")}</p>
          <p className="mt-1 text-sm text-[#817367]">{t("Practical, quality-first picks")}</p>
        </div>
        <div className="px-4 py-5">
          <p className="text-sm font-semibold text-[#4c3a2f]">{t("Instant access")}</p>
          <p className="mt-1 text-sm text-[#817367]">{t("Digital products, ready to use")}</p>
        </div>
        <div className="px-4 py-5">
          <p className="text-sm font-semibold text-[#4c3a2f]">{t("A simpler workflow")}</p>
          <p className="mt-1 text-sm text-[#817367]">{t("Tools to help you do your best work")}</p>
        </div>
      </div>
    </div>
  );
};

export default RatingCard;
