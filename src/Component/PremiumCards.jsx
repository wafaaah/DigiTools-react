import { use } from "react";

const premiumToolsPromise = fetch("./Tools.json").then((res) => res.json());

const PremiumCards = ({ carts, setCarts }) => {

  const tools = use(premiumToolsPromise);
  console.log(tools);

  const addToCart = (tool) => {
    const isExist = carts.find(c => c.id == tool.id);
    if (isExist) {
      alert("Item is already added");
      return;
    }

    

    console.log(tool);
    setCarts([...carts, tool]);

    
  };

  return (
    <div className="grid grid-cols-3 gap-6 mt-12 px-30">

      {tools.map((tool) => (

        <div key={tool.id} className="h-full">

          <div className="card h-full bg-base-100 shadow-sm">

            <div className="card-body flex flex-col">

              <span className="badge badge-xs badge-warning flex justify-between items-end">
                {tool.tag}
              </span>

              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">{tool.name}</h2>
                <span className="text-3xl">{tool.icon}</span>
              </div>

              <p className="text-gray-500">
                {tool.description}
              </p>

              <span className="text-xl">
                {tool.price}/{tool.period}
              </span>

              <ul className="mt-6 flex flex-col gap-2 text-xs">

                {tool.features.map((feature, index) => (

                  <li key={index}>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-4 me-2 inline-block text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    <span>{feature}</span>

                  </li>

                ))}

              </ul>

              <div className="mt-auto pt-6">

              

                <button
                  onClick={() =>addToCart(tool)}
                  className={`btn ${
                  carts.some((item) => item.id === tool.id)
                    ? "btn-success"
                    : "btn-primary"
                }`}
                >
                {carts.some((item) => item.id === tool.id)
                  ? "Added to the Cart"
                  : "Buy Now"}
              </button>

              </div>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
};

export default PremiumCards;