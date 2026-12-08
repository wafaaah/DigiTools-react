import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import useStorePreferences from "../context/useStorePreferences";

const PremiumCards = ({ carts, setCarts, user }) => {
  const { t } = useStorePreferences();
  const [tools, setTools] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    let isMounted = true;

    fetch(`${import.meta.env.BASE_URL}Tools.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("The product list has an invalid format.");
        }

        if (isMounted) {
          setTools(data);
        }
      })
      .catch((fetchError) => {
        if (isMounted) {
          setError(fetchError.message);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(tools.map((tool) => tool.category).filter(Boolean))],
    [tools]
  );

  const visibleTools = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    const filteredTools = tools.filter((tool) => {
      const matchesCategory =
        activeCategory === "All" || tool.category === activeCategory;
      const searchableText = [
        tool.name,
        tool.description,
        tool.category,
        t(tool.name),
        t(tool.description),
        t(tool.category),
      ].join(" ").toLowerCase();
      return matchesCategory && searchableText.includes(normalizedSearch);
    });

    if (sortBy === "price-low") {
      return filteredTools.sort(
        (a, b) => Number(a.price.replace("$", "")) - Number(b.price.replace("$", ""))
      );
    }

    if (sortBy === "price-high") {
      return filteredTools.sort(
        (a, b) => Number(b.price.replace("$", "")) - Number(a.price.replace("$", ""))
      );
    }

    if (sortBy === "name") {
      return filteredTools.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filteredTools;
  }, [activeCategory, search, sortBy, t, tools]);

  const toggleCartItem = (tool) => {
    const isInCart = carts.some((item) => item.id === tool.id);
    if (isInCart) {
      setCarts((currentCart) => currentCart.filter((item) => item.id !== tool.id));
      toast.info(`${t(tool.name)} ${t("removed from your cart.")}`);
      return;
    }

    setCarts((currentCart) => [...currentCart, tool]);
    toast.success(`${t(tool.name)} ${t("added to your cart.")}`);
  };

  if (isLoading) {
    return <p className="mx-auto max-w-7xl px-4 py-16 text-center text-[#74665a]" role="status">{t("Loading the collection...")}</p>;
  }

  if (error) {
    return (
      <p className="mx-auto max-w-7xl px-4 py-16 text-center text-[#8b3c2b]" role="alert">
        {t("Unable to load products:")} {error}
      </p>
    );
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-7 px-4 pb-24 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-9 lg:px-8">
      <aside className="gradient-option h-fit rounded-3xl border border-[#e6d9cb] bg-[#f4ece3] p-5 sm:p-6 lg:sticky lg:top-28">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9a765c]">{t("Refine your find")}</p>
        <h3 className="mt-2 font-serif text-2xl text-[#3d3027]">{t("Browse")}</h3>

        <label className="relative mt-5 block">
          <span className="sr-only">{t("Search products")}</span>
          <svg aria-hidden="true" className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#9a8b7d]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="11" cy="11" r="7" />
            <path strokeLinecap="round" d="m16 16 4 4" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("Search tools")}
            className="w-full rounded-xl border border-[#dfd2c4] bg-[#fbf8f4] py-3 pl-10 pr-3 text-sm text-[#3d3027] outline-none transition placeholder:text-[#a59688] focus:border-[#9a765c] focus:ring-4 focus:ring-[#eadbcb]/70"
          />
        </label>

        <div className="mt-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#817367]">{t("Categories")}</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1">
            {categories.map((category) => {
              const count = category === "All"
                ? tools.length
                : tools.filter((tool) => tool.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                    activeCategory === category
                      ? "gradient-brand font-semibold text-white shadow-sm"
                      : "text-[#74665a] hover:bg-white/70 hover:text-[#4c3a2f]"
                  }`}
                >
                  <span>{t(category)}</span>
                  <span className={`text-xs ${activeCategory === category ? "text-[#eadbcb]" : "text-[#a59688]"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <label className="mt-7 block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#817367]">{t("Sort by")}</span>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="w-full rounded-xl border border-[#dfd2c4] bg-[#fbf8f4] px-3 py-3 text-sm text-[#625449] outline-none focus:border-[#9a765c] focus:ring-4 focus:ring-[#eadbcb]/70"
          >
            <option value="featured">{t("Featured")}</option>
            <option value="price-low">{t("Price: low to high")}</option>
            <option value="price-high">{t("Price: high to low")}</option>
            <option value="name">{t("Name: A to Z")}</option>
          </select>
        </label>

        <div className="mt-7 border-t border-[#dfd2c4] pt-5">
          <p className="text-sm font-semibold text-[#4c3a2f]">{t("A little note")}</p>
          <p className="mt-2 text-xs leading-5 text-[#817367]">{t("Sign in to add a tool to your cart. Keep exploring until you find the right fit.")}</p>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a765c]">{t("Selected for you")}</p>
            <h3 className="mt-2 font-serif text-2xl text-[#3d3027] sm:text-3xl">{t("The digital shelf")}</h3>
          </div>
          <p className="text-sm text-[#817367]" aria-live="polite">
            {visibleTools.length} {t(visibleTools.length === 1 ? "tool" : "tools")} {t("found")}
          </p>
        </div>

      {visibleTools.length > 0 ? (
        <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleTools.map((tool) => {
            const isInCart = carts.some((item) => item.id === tool.id);

            return (
              <article
                key={tool.id}
                className="gradient-option flex h-full flex-col overflow-hidden rounded-2xl border border-[#e9dfd3] bg-white shadow-[0_8px_24px_rgba(70,49,32,0.045)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(70,49,32,0.11)]"
              >
                <div className="gradient-soft relative flex h-36 items-center justify-center bg-[#f4ece3]">
                  <span className="text-6xl" role="img" aria-label={t(tool.category)}>{tool.icon}</span>
                  <span className="absolute left-4 top-4 rounded-full border border-[#e5d8ca] bg-white/90 px-3 py-1 text-xs font-medium text-[#765943]">
                    {t(tool.category)}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-[#e6d5c4] px-3 py-1 text-[11px] font-semibold text-[#594536]">
                    {t(tool.tag)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="min-h-12 text-lg font-semibold leading-6 text-[#3d3027]">{t(tool.name)}</h3>
                    <p className="shrink-0 text-right text-lg font-semibold text-[#6f5140]">
                      {tool.price}
                      <span className="mt-0.5 block text-[11px] font-normal text-[#9a8b7d]">{t(tool.period)}</span>
                    </p>
                  </div>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-[#817367]">{t(tool.description)}</p>

                  <ul className="mt-4 flex-1 space-y-2 border-t border-[#f0e9e1] pt-4 text-sm text-[#625449]">
                    {tool.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-0.5 text-[#9a765c]" aria-hidden="true">✓</span>
                        <span>{t(feature)}</span>
                      </li>
                    ))}
                  </ul>

                  {user ? (
                    <button
                      type="button"
                      onClick={() => toggleCartItem(tool)}
                      className={`mt-5 w-full rounded-full px-4 py-3 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-[#eadbcb] ${
                        isInCart
                          ? "border border-[#cdb7a1] bg-[#f4ece3] text-[#6f5140] hover:bg-[#eadbcb]"
                            : "gradient-brand text-white hover:brightness-105"
                      }`}
                    >
                      {t(isInCart ? "Remove from cart" : "Add to cart")}
                    </button>
                  ) : (
                    <a
                      href="#/login"
                      className="gradient-soft mt-5 flex w-full justify-center rounded-full border border-[#dfd2c4] px-4 py-3 text-sm font-semibold text-[#6f5140] transition hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-[#eadbcb]"
                    >
                      {t("Sign in to purchase")}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-[#d8c8b7] bg-white/70 px-6 py-14 text-center">
          <p className="text-lg font-semibold text-[#4c3a2f]">{t("No tools match those filters.")}</p>
          <p className="mt-2 text-sm text-[#817367]">{t("Try another search or choose a different category.")}</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
            className="mt-5 rounded-full border border-[#dfd2c4] px-5 py-2.5 text-sm font-semibold text-[#6f5140] hover:bg-[#f4ece3]"
          >
            {t("Clear filters")}
          </button>
        </div>
      )}
      </div>
    </div>
  );
};

export default PremiumCards;
