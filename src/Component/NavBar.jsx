const NavBar = ({carts}) => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-9">
      <div className="navbar-start">
        <a className="btn btn-ghost text-xl text-purple-700">DigiTools</a>
        
      </div>
      <div className="flex-none">
            <ul className="menu menu-horizontal">
              <li><a href="Products">Products</a></li>
              <li><a href="Features">Features</a></li>
              <li><a href="Pricing">Pricing</a></li>
              <li><a href="Testimonials">Testimonials</a></li>
              <li><a href="FAQ">FAQ</a></li>
            </ul>
      </div>
      
      <div className="navbar-end space-x-6">
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle gap-7">
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />{" "}
              </svg>
              <span className="badge badge-sm indicator-item">{carts.length}</span>
            </div>  
          </div>
        </div>
         <div className="flex justify-center items-center gap-5">
        <a href="Login">Login</a>    
       <a className="btn rounded-4xl bg-purple-600 text-white">Get started</a>
      </div>
      </div>
     
      
    </div>
  );
};

export default NavBar;
