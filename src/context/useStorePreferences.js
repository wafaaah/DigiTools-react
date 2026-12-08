import { useContext } from "react";
import PreferencesContext from "./PreferencesContext";

const useStorePreferences = () => {
  const preferences = useContext(PreferencesContext);
  if (!preferences) {
    throw new Error("useStorePreferences must be used within StorePreferencesProvider.");
  }
  return preferences;
};

export default useStorePreferences;
