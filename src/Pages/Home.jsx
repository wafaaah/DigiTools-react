import { useEffect, useState } from "react";
import NavBar from "../Component/NavBar";
import Banner from "../Component/Banner";
import RatingCard from "../Component/RatingCard";
import Premium from "../Component/Premium";
import PremiumCards from "../Component/PremiumCards";
import Start from "../Component/Start";
import Pricing from "../Component/Pricing";
import ExploreProduct from "../Component/ExploreProduct";
import Footer from "../Component/Footer";
import Tabs from "../Component/Tabs";
import Cart from "../Component/Cart";

const Home = ({ user, onLogout, carts, setCarts }) => {
    const [activeTab, setActiveTab] = useState(() =>
        window.sessionStorage.getItem("digitools-active-tab") === "cart"
            ? "cart"
            : "products"
    );

    useEffect(() => {
        window.sessionStorage.setItem("digitools-active-tab", activeTab);
        if (activeTab === "products") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [activeTab]);

    const handleOrderComplete = () => {
        window.sessionStorage.removeItem("digitools-preview-complete");
        setCarts([]);
        setActiveTab("products");
    };

    return (
        <div className="min-h-screen bg-[#fbf8f4] text-[#3d3027]">
            <NavBar
                carts={carts}
                user={user}
                onLogout={onLogout}
                onCartClick={() => setActiveTab("cart")}
            />

            {activeTab === "products" ? (
                <>
                    <Banner />
                    <RatingCard />
                    <section id="products" className="scroll-mt-24">
                        <Premium />
                        <PremiumCards
                            carts={carts}
                            setCarts={setCarts}
                            user={user}
                        />
                    </section>
                    <section id="benefits" className="scroll-mt-24">
                        <Start />
                    </section>
                    <section id="plans" className="scroll-mt-24">
                        <Pricing />
                    </section>
                    <ExploreProduct user={user} />
                </>
            ) : (
                <main className="mx-auto min-h-[65vh] max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <Tabs
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        carts={carts}
                    />
                    <Cart
                        carts={carts}
                        setCarts={setCarts}
                        user={user}
                        onContinueShopping={() => setActiveTab("products")}
                        onCompleteOrder={handleOrderComplete}
                    />
                </main>
            )}

            <Footer />
        </div>
    );
};

export default Home;