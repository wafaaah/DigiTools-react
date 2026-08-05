const Pricing = () => {
  return (
    <div className=" p-30">
        <div className="text-4xl flex justify-center text-center ">
        Simple, Transparent Pricing
        </div>
        <div className="text-gray-500 flex justify-center text-center mt-4">
        Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </div>

        <div className="grid grid-cols-3 justify-center gap-6 mt-30">
        
          <div className="card w-90 bg-base-100 shadow-2xl rounded-2xl p-auto gap-6">
            <div className="card-body">
              
              <div className="flex justify-between">
              <h5 className="text-3xl font-bold">Starter</h5>
              </div>
              <p className="text-gray-500">Perfect for getting started</p>
              <span className="text-xl">
              $0 <span className="text-gray-400">/Month</span>
              </span>
              <ul className="mt-6 flex flex-col gap-2 text-xs">
              <li>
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
                Access to 10 free tools
              </li>

              <li>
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
                Basic templates
              </li>

              <li>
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
                Community support
              </li>
              <li>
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
                1 project per month
              </li>
              </ul>
              <div className="mt-6">
               <button
               
                className="btn btn-primary btn-block rounded-full"
              >
                Buy Now
               </button>
              </div>
            </div>
         </div>

         <div className="card w-90 bg-base-100  shadow-2xl gap-6">
          <div className="card-body bg-purple-700 rounded-2xl">
            <span className="badge badge-xs badge-warning flex justify-between items-end ">
              Most Popular
            </span>
            <div className="flex justify-between">
              <h5 className="text-3xl font-bold text-white">Pro</h5>
            </div>
            <p className=" text-white">Perfect for getting started</p>
            <span className="text-xl text-white">
              $29 <span className="text-white">/Month</span>
            </span>
            <ul className="mt-6 flex flex-col gap-2 text-xs text-white ">
              <li>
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
                Access to 10 free tools
              </li>

              <li>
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
                Basic templates
              </li>

              <li>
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
                Community support
              </li>
              <li>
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
                1 project per month
              </li>
              </ul>
              <div className="mt-6">
              <button
                
                className="btn btn-white btn-block rounded-full text-purple-700"
              >
                Start Pro Trial
              </button>
             </div>
          </div>
         </div>

         <div className="card w-90 bg-base-100 shadow-2xl rounded-2xl">
            <div className="card-body">
              
              <div className="flex justify-between">
              <h5 className="text-3xl font-bold">Enterprise</h5>
              </div>
              <p className="text-gray-500">Perfect for getting started</p>
              <span className="text-xl">
              $99 <span className="text-gray-400">/Month</span>
             </span>
              <ul className="mt-6 flex flex-col gap-2 text-xs">
              <li>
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
                Access to 10 free tools
              </li>

              <li>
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
                Basic templates
              </li>

              <li>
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
                Community support
              </li>
              <li>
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
                1 project per month
              </li>
              </ul>
              <div className="mt-6">
              <button
                
                className="btn btn-primary btn-block rounded-full"
              >
                Buy Now
              </button>
             </div>
          </div>
        </div>
        </div>
     </div>
    );
};

export default Pricing;
