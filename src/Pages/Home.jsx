import { useState } from "react";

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

const Home = () => {

    const [carts, setCarts] = useState([]);
    const [activeTab, setActiveTab] = useState("products");

    return (
        <div>

            {/* Navbar */}
            <NavBar carts={carts}></NavBar>

            {/* Banner */}
            <div className="px-36">
                <Banner></Banner>
            </div>

            {/* Other Sections */}
            <RatingCard></RatingCard>

            <Premium></Premium>

            {/* Tabs */}
            <Tabs
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                carts={carts}
            ></Tabs>

            {/* Products / Cart */}
            {
                activeTab === "products" ? (
                    <PremiumCards
                        carts={carts}
                        setCarts={setCarts}
                    ></PremiumCards>
                ) : (
                    <Cart
                        carts={carts}
                        setCarts={setCarts}
                    ></Cart>
                )
            }

            {/* Remaining Sections */}
            <Start></Start>

            <Pricing></Pricing>

            <ExploreProduct></ExploreProduct>

            <Footer></Footer>

        </div>
    );
};

export default Home;