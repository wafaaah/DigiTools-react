import { toast } from "react-toastify";
const Carts = ({ carts, setCarts }) => {

  const total = carts.reduce(
    (sum, tool) => sum + Number(tool.price.replace("$", "")),
    0
  );

  const removeCartItem = (id) => {
  const removedItem = carts.find((tool) => tool.id === id);

  const filteredCart = carts.filter((tool) => tool.id !== id);
  setCarts(filteredCart);

  toast.error(`${removedItem.name} removed from cart!`);
  };
   
  const handleCheckout = () => {
  toast.success("Proceeding to checkout...");
  };


  if (carts.length === 0) {
    return (
      <div className="text-center mt-20">
        
        <h2 className="text-3xl font-bold">Your Cart is Empty</h2>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white rounded-xl shadow-lg p-8">

      <h2 className="text-3xl font-bold mb-8">
        Your Cart
      </h2>

      <div className="space-y-5">

        {carts.map((tool) => (

          <div
            key={tool.id}
            className="flex justify-between items-center bg-gray-100 rounded-xl p-5"
          >

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-3xl">
                {tool.icon}
              </div>

              <div>

                <h3 className="text-xl font-semibold">
                  {tool.name}
                </h3>

                <p className="text-gray-500">
                  {tool.price}/{tool.period}
                </p>

              </div>

            </div>

            <button
              onClick={() => removeCartItem(tool.id)}
              className="btn btn-error btn-outline btn-sm"
            >
              Remove
            </button>

          </div>

        ))}

      </div>

      <div className="border-t mt-8 pt-5 flex justify-between">

        <h2 className="text-2xl font-bold">
          Total
        </h2>

        <h2 className="text-2xl font-bold">
          ${total}
        </h2>

      </div>

      <button 
      onClick={handleCheckout}
      className="btn btn-primary w-full mt-8 rounded-full">
        Proceed To Checkout
      </button>

    </div>
  );
};

export default Carts;