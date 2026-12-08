import { useEffect, useMemo, useState } from "react";
import PreferencesContext from "./PreferencesContext";
import translations from "../data/translations";

const readPreference = (key, allowed, fallback) => {
  const storedValue = window.localStorage.getItem(key);
  return allowed.includes(storedValue) ? storedValue : fallback;
};

export const StorePreferencesProvider = ({ children }) => {
  const [theme, setTheme] = useState(() =>
    readPreference("digitools-theme", ["light", "dark"], "light")
  );
  const [language, setLanguage] = useState(() =>
    readPreference("digitools-language", ["en", "bn"], "en")
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem("digitools-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem("digitools-language", language);
  }, [language]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      language,
      setLanguage,
      t: (text) => (language === "bn" ? translations[text] || text : text),
    }),
    [language, theme]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
};
