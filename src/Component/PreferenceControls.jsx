import useStorePreferences from "../context/useStorePreferences";

const PreferenceControls = () => {
  const { theme, setTheme, language, setLanguage, t } = useStorePreferences();
  const nextTheme = theme === "light" ? "dark" : "light";
  const nextLanguage = language === "en" ? "bn" : "en";
  const themeLabel = t(nextTheme === "dark" ? "Switch to dark mode" : "Switch to light mode");
  const languageLabel = t(nextLanguage === "bn" ? "Switch language to Bangla" : "Switch language to English");

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <button
        type="button"
        onClick={() => setTheme(nextTheme)}
        className="flex size-8 items-center justify-center rounded-full border border-[#dfd2c4] text-[#6f5140] transition hover:border-[#9b7962] hover:bg-[#f4ece3] sm:size-10"
        aria-label={themeLabel}
        title={themeLabel}
      >
        {theme === "light" ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.6 8.6 0 1 0 20.2 15.1Z" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-4">
            <circle cx="12" cy="12" r="4" />
            <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        )}
      </button>
      <button
        type="button"
        onClick={() => setLanguage(nextLanguage)}
        className="min-w-9 rounded-full border border-[#dfd2c4] px-2 py-2 text-[11px] font-bold text-[#6f5140] transition hover:border-[#9b7962] hover:bg-[#f4ece3]"
        aria-label={languageLabel}
        title={languageLabel}
      >
        {language === "en" ? "বাং" : "EN"}
      </button>
    </div>
  );
};

export default PreferenceControls;
