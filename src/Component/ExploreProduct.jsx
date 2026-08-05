

const ExploreProduct = () => {
    return (
        <div className="mt-25 bg-purple-600 p-30 items-center ">
            <div className="flex justify-center items-center text-4xl text-white ">Ready to Transform Your Workflow?</div>
            <div className="text-gray-300 flex justify-center items-center mt-4">Join thousands of professionals who are already using Digitools to work smarter.
            </div>
            <span className="flex justify-center items-center text-gray-300 ">Start your free trial today.</span> 
            <div className="flex justify-center items-center gap-10 mt-10 w-auto h-auto">
                 <button className="btn rounded-full bg-white
                 text-purple-600">Explore Product</button>
                 <button className="btn text-white border-white bg-transparent rounded-full ">View Pricing</button>
                
            </div>
             <div className="flex justify-center items-center text-gray-300 mt-10">14-day free trial • No credit card required • Cancel anytime</div>
          
        </div>
    );
};

export default ExploreProduct;