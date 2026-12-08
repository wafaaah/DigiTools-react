import useStorePreferences from "../context/useStorePreferences";

const Tabs = ({ activeTab, setActiveTab, carts }) => {
  const { t } = useStorePreferences();

  return (
    <div className="flex justify-center">
      <div className="flex items-center rounded-full border border-[#e5d8ca] bg-white p-1 shadow-sm">

        <button
          onClick={() => setActiveTab("products")}
          className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
            activeTab === "products"
              ? "gradient-brand text-white shadow-sm"
              : "text-[#74665a] hover:bg-[#f4ece3]"
          }`}
        >
          {t("Products")}
        </button>

        <button
          onClick={() => setActiveTab("cart")}
          className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
            activeTab === "cart"
              ? "gradient-brand text-white shadow-sm"
              : "text-[#74665a] hover:bg-[#f4ece3]"
          }`}
        >
          {t("Cart")} ({carts.length})
        </button>

      </div>

    </div>
  );
};

export default Tabs;