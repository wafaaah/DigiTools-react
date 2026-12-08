import BrandLogo from "./BrandLogo";
import PreferenceControls from "./PreferenceControls";
import useStorePreferences from "../context/useStorePreferences";

const NavBar = ({ carts, user, onLogout, onCartClick }) => {
  const { t } = useStorePreferences();

  return (
    <header className="sticky top-0 z-30 border-b border-[#e9dfd3] bg-[#fbf8f4]/95 shadow-[0_4px_20px_rgba(70,49,32,0.04)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
      <a href="#/" aria-label={t("DigiTools home")} className="shrink-0 text-lg sm:text-xl">
        <span className="sm:hidden"><BrandLogo compact /></span>
        <span className="hidden sm:inline-flex"><BrandLogo /></span>
      </a>

      <nav aria-label={t("Main navigation")} className="hidden items-center gap-8 text-sm font-medium text-[#74665a] md:flex">
        <a className="transition hover:text-[#6f5140]" href="#products">{t("Shop")}</a>
        <a className="transition hover:text-[#6f5140]" href="#benefits">{t("Why DigiTools")}</a>
        <a className="transition hover:text-[#6f5140]" href="#plans">{t("Plans")}</a>
      </nav>

      <div className="flex items-center gap-1.5 sm:gap-3">
        <PreferenceControls />
        <button
          type="button"
          onClick={onCartClick}
          className="inline-flex items-center gap-2 rounded-full border border-[#dfd2c4] px-2.5 py-2 text-sm font-semibold text-[#4c3a2f] transition hover:border-[#9b7962] hover:bg-[#f4ece3] sm:px-4"
          aria-label={`${t("Open cart")}, ${carts.length} ${t(carts.length === 1 ? "item" : "items")}`}
        >
          <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L21 8H6" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          <span className="hidden sm:inline">{t("Cart")}</span>
          <span className="gradient-brand flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-xs text-white">{carts.length}</span>
        </button>

        {user ? (
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="max-w-10 truncate text-[10px] font-medium text-[#74665a] sm:max-w-36 sm:text-sm" title={user.username}>{user.username}</span>
            <button
              type="button"
              onClick={onLogout}
              aria-label={t("Sign out")}
              title={t("Sign out")}
              className="flex size-8 items-center justify-center rounded-full text-[10px] font-semibold text-[#6f5140] transition hover:bg-[#f4ece3] sm:h-auto sm:w-auto sm:px-3 sm:py-2 sm:text-sm"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4 sm:hidden">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 17l5-5-5-5m5 5H3m9-9h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
              </svg>
              <span className="hidden whitespace-nowrap sm:inline">{t("Sign out")}</span>
            </button>
          </div>
        ) : (
          <>
            <a href="#/login" className="whitespace-nowrap rounded-full px-1 py-2 text-[10px] font-semibold text-[#6f5140] transition hover:bg-[#f4ece3] sm:px-3 sm:text-sm">{t("Log in")}</a>
            <a href="#products" className="gradient-brand hidden rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-[0_5px_16px_rgba(111,81,64,0.2)] transition hover:brightness-105 sm:inline-flex">
              {t("Explore tools")}
            </a>
          </>
        )}
      </div>
      </div>
    </header>
  );
};

export default NavBar;
