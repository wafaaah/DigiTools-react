const Tabs = ({ activeTab, setActiveTab, carts }) => {
  return (
    <div className="flex justify-center mt-10">

      <div className="flex items-center bg-white border border-gray-200 rounded-full p-1 shadow-sm">

        <button
          onClick={() => setActiveTab("products")}
          className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
            activeTab === "products"
              ? "bg-gradient-to-r from-violet-700 to-fuchsia-500 text-white shadow-md"
              : "bg-transparent text-gray-700"
          }`}
        >
          Products
        </button>

        <button
          onClick={() => setActiveTab("cart")}
          className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
            activeTab === "cart"
              ? "bg-gradient-to-r from-violet-700 to-fuchsia-500 text-white shadow-md"
              : "bg-transparent text-gray-700"
          }`}
        >
          Cart ({carts.length})
        </button>

      </div>

    </div>
  );
};

export default Tabs;