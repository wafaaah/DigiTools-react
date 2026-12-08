
import { useEffect, useState } from "react";
import './App.css'
import Home from "./Pages/Home"
import Login from "./Pages/Login"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css";
import {
  StorePreferencesProvider,
} from "./context/StorePreferences";
import useStorePreferences from "./context/useStorePreferences";

const readStoredUser = () => {
  const savedUser =
    window.localStorage.getItem("digitools-demo-user") ||
    window.sessionStorage.getItem("digitools-demo-user");

  if (!savedUser) {
    return null;
  }

  try {
    const user = JSON.parse(savedUser);
    if (typeof user.email === "string" && typeof user.username === "string") {
      return user;
    }

    throw new Error("Stored demo account is missing its username or email.");
  } catch (error) {
    window.localStorage.removeItem("digitools-demo-user");
    window.sessionStorage.removeItem("digitools-demo-user");
    console.error("Could not restore the demo account session.", error);
    return null;
  }
};

const readStoredCart = () => {
  const savedCart = window.sessionStorage.getItem("digitools-demo-cart");
  if (!savedCart) {
    return [];
  }

  try {
    const cart = JSON.parse(savedCart);
    if (Array.isArray(cart)) {
      return cart;
    }

    throw new Error("Stored demo cart is not a list.");
  } catch (error) {
    window.sessionStorage.removeItem("digitools-demo-cart");
    console.error("Could not restore the demo cart.", error);
    return [];
  }
};

function AppContent() {
  const { theme } = useStorePreferences();
  const [isLoginPage, setIsLoginPage] = useState(
    window.location.hash === "#/login"
  );
  const [user, setUser] = useState(readStoredUser);
  const [carts, setCarts] = useState(readStoredCart);

  useEffect(() => {
    const handleRouteChange = () => {
      setIsLoginPage(window.location.hash === "#/login");
    };

    window.addEventListener("hashchange", handleRouteChange);
    return () => window.removeEventListener("hashchange", handleRouteChange);
  }, []);

  useEffect(() => {
    window.sessionStorage.setItem("digitools-demo-cart", JSON.stringify(carts));
  }, [carts]);

  const handleLogin = (account, rememberMe) => {
    window.localStorage.removeItem("digitools-demo-user");
    window.sessionStorage.removeItem("digitools-demo-user");
    const storage = rememberMe ? window.localStorage : window.sessionStorage;
    storage.setItem("digitools-demo-user", JSON.stringify(account));
    setUser(account);
    window.location.hash = "#/";
  };

  const handleLogout = () => {
    window.localStorage.removeItem("digitools-demo-user");
    window.sessionStorage.removeItem("digitools-demo-user");
    window.sessionStorage.removeItem("digitools-active-tab");
    window.sessionStorage.removeItem("digitools-preview-complete");
    setUser(null);
    setCarts([]);
  };

  return (
    <>
      {isLoginPage ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Home
          user={user}
          onLogout={handleLogout}
          carts={carts}
          setCarts={setCarts}
        />
      )}
      <ToastContainer position="bottom-right" autoClose={2600} theme={theme} />
    </>
  )
}

function App() {
  return (
    <StorePreferencesProvider>
      <AppContent />
    </StorePreferencesProvider>
  );
}

export default App;
