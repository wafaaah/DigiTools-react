import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useStorePreferences from "../context/useStorePreferences";

const Cart = ({ carts, setCarts, user, onContinueShopping, onCompleteOrder }) => {
  const { t } = useStorePreferences();
  const [isReviewing, setIsReviewing] = useState(
    () => window.sessionStorage.getItem("digitools-preview-complete") === "true"
  );
  const [isConfirmed, setIsConfirmed] = useState(
    () => window.sessionStorage.getItem("digitools-preview-complete") === "true"
  );
  const total = carts.reduce(
    (sum, tool) => sum + Number(tool.price.replace(/[^\d.]/g, "")),
    0
  );
  const totalsByPeriod = carts.reduce(
    (totals, tool) => {
      const price = Number(tool.price.replace(/[^\d.]/g, ""));
      totals[tool.period] = (totals[tool.period] || 0) + price;
      return totals;
    },
    {}
  );

  const removeCartItem = (id) => {
    setCarts((currentCart) => currentCart.filter((tool) => tool.id !== id));
  };

  const handleCheckout = () => {
    setIsReviewing(true);
    setIsConfirmed(false);
  };

  const handleDemoOrder = (event) => {
    event.preventDefault();
    window.sessionStorage.setItem("digitools-preview-complete", "true");
    window.location.reload();
  };

  const finishDemoOrder = () => {
    onCompleteOrder();
    toast.success(t("Demo bill confirmed. Your cart is now clear."));
  };

  useEffect(() => {
    if (isConfirmed) {
      window.sessionStorage.removeItem("digitools-preview-complete");
    }
  }, [isConfirmed]);

  if (carts.length === 0) {
    return (
      <section className="mx-auto mt-8 max-w-3xl rounded-3xl border border-[#e9dfd3] bg-white px-6 py-16 text-center shadow-[0_8px_24px_rgba(70,49,32,0.04)]">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#f4ece3] text-2xl text-[#80634e]" aria-hidden="true">⌑</div>
        <h1 className="mt-5 text-2xl font-semibold text-[#3d3027]">{t("Your cart is waiting for a good idea.")}</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#817367]">
          {t("Browse the collection and add the digital tools that fit your workflow.")}
        </p>
        <button
          type="button"
          onClick={onContinueShopping}
          className="gradient-brand mt-7 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105"
        >
          {t("Continue shopping")}
        </button>
      </section>
    );
  }

  return (
    <section className="mt-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#9a765c]">{t("Your selection")}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#3d3027]">{t("Shopping cart")}</h1>
        <p className="mt-2 text-sm text-[#817367]">{carts.length} {t(carts.length === 1 ? "item" : "items")} {t("selected")}</p>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          {carts.map((tool) => (
            <article key={tool.id} className="flex flex-col gap-4 rounded-2xl border border-[#e9dfd3] bg-white p-5 shadow-[0_5px_18px_rgba(70,49,32,0.035)] sm:flex-row sm:items-center">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#f4ece3] text-3xl" role="img" aria-label={t(tool.category)}>
                {tool.icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[#9a765c]">{t(tool.category)}</p>
                <h2 className="mt-1 text-lg font-semibold text-[#3d3027]">{t(tool.name)}</h2>
                <p className="mt-1 text-sm text-[#817367]">{tool.price} / {t(tool.period)}</p>
              </div>
              <div className="flex items-center justify-between gap-5 sm:justify-end">
                <span className="font-semibold text-[#4c3a2f]">{tool.price}</span>
                <button
                  type="button"
                  onClick={() => removeCartItem(tool.id)}
                  className="rounded-full px-3 py-2 text-sm font-medium text-[#8b5b4b] transition hover:bg-[#f8ece8]"
                  aria-label={`${t("Remove")} ${t(tool.name)} ${t("from cart")}`}
                >
                  {t("Remove")}
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="rounded-2xl border border-[#e9dfd3] bg-white p-6 shadow-[0_8px_24px_rgba(70,49,32,0.05)]">
          <h2 className="text-lg font-semibold text-[#3d3027]">{t("Order summary")}</h2>
          <div className="mt-5 space-y-3 border-b border-[#eee5dc] pb-5 text-sm text-[#74665a]">
            {["one-time", "monthly", "yearly"].filter((period) => totalsByPeriod[period]).map((period) => (
              <div key={period} className="flex justify-between gap-4">
                <span>{t(period === "one-time" ? "One-time" : `${period[0].toUpperCase()}${period.slice(1)} renewal`)}</span>
                <span className="font-medium text-[#4c3a2f]">${totalsByPeriod[period].toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between gap-4">
              <span>{t("Digital delivery")}</span>
              <span className="font-medium text-[#6f5140]">{t("Included")}</span>
            </div>
          </div>
          <div className="flex justify-between gap-4 py-5">
            <span className="font-semibold text-[#3d3027]">{t("Due today")}</span>
            <span className="text-xl font-semibold text-[#3d3027]">${total.toFixed(2)}</span>
          </div>
          <p className="-mt-2 mb-4 text-xs leading-5 text-[#9a8b7d]">
            {t("Recurring items renew at the intervals shown on their product cards.")}
          </p>
          <button
            type="button"
            onClick={handleCheckout}
            className="gradient-brand w-full rounded-full px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-[#eadbcb]"
          >
            {t("Continue to checkout")}
          </button>
          <p className="mt-3 text-center text-xs leading-5 text-[#9a8b7d]">
            {t("Digital products. Payment is not processed in this demo.")}
          </p>
        </aside>
      </div>

      {isReviewing && (
        <div className="mt-6 rounded-2xl border border-[#d8c8b7] bg-[#f4ece3] p-6 sm:p-8">
          {isConfirmed ? (
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div role="status">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#80634e]">{t("Order preview ready")}</p>
                <h2 className="mt-2 text-2xl font-semibold text-[#3d3027]">{t("Your bill is ready to confirm.")}</h2>
                <p className="mt-3 text-sm leading-6 text-[#74665a]">
                  {t("Due today:")} <strong>${total.toFixed(2)}</strong>. {t("This is a demo only; no order was saved and no payment was processed.")}
                </p>
              </div>
              <button
                type="button"
                onClick={finishDemoOrder}
                className="gradient-brand shrink-0 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-[#eadbcb]"
              >
                {t("Confirm bill & return home")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleDemoOrder} className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#80634e]">{t("Checkout preview")}</p>
                <h2 className="mt-2 text-xl font-semibold text-[#3d3027]">{t("Review your order")}</h2>
                <p className="mt-2 text-sm text-[#74665a]">{t("Signed in as")} {user?.username}</p>
                <p className="mt-2 max-w-xl text-xs leading-5 text-[#817367]">
                  {t("This storefront has no payment provider connected. Confirming creates only an on-screen preview; it will not charge you or create a real order.")}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <button type="button" onClick={() => setIsReviewing(false)} className="gradient-soft rounded-full border border-[#cdb7a1] px-5 py-3 text-sm font-semibold text-[#6f5140] hover:brightness-105">
                  {t("Back to cart")}
                </button>
                <button type="submit" className="gradient-brand rounded-full px-5 py-3 text-sm font-semibold text-white shadow-md hover:brightness-105">
                  {t("Preview order")}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </section>
  );
};

export default Cart;
