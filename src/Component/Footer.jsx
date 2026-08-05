import SocialLinks from '../asssets/SocialLinks.png'

const Footer = () => {
    return (
        <div className='bg-blue-950 p-30 gap-x-2'>
            <div className=" grid grid-cols-6 space-y-4  ">
            <div className="col-span-2">
                <div className="text-3xl font-bold text-white ">DigiTools</div>
                <p className="text-gray-400 mt-5">Premium digital tools for creators, <br />professionals, and businesses. Work smarter <br /> with our suite of powerful tools.</p>
                
            </div>
            <div className="text-white ">
                <div className="text-2xl ">Product</div>
                <div className="text-gray-400 mt-5">
                    <ul>
                    <li>Features</li>
                    <li>Pricing</li>
                    <li>Templates</li>
                    <li>Integration</li>

                   </ul>
                </div>
              
            </div>
            <div className="text-white">
                <div className="flex justify-between text-2xl">Company</div>
                <div className="text-gray-400 mt-5">
                    <ul>
                    <li>About</li>
                    <li>Blog</li>
                    <li>Careers</li>
                    <li>Press</li>

                </ul>
                </div>
               
            </div>
            <div className="text-white ">
                <div className="flex justify-between text-2xl">Resources</div>
                <div className="text-gray-400 mt-5">
                     <ul>
                    <li>Documentation</li>
                    <li>Help center</li>
                    <li>Community</li>
                    <li>Contest</li>

                </ul>
                </div>
               
            </div>

            <div className=''>
                <div className="text-2xl text-white">Social Links</div>
                <div className='mt-5'>
                    
                    <img src={SocialLinks}/>
                </div>
            </div> 
        </div>
         <div className="flex w-full flex-col ">
         
         <div className="divider divider-neutral"></div>
         <div className='flex justify-between '>
            <div className="flex items-end text-gray-400">© 2026 Digitools. All rights reserved.</div>
           <div className='flex justify-between items-end text-gray-400'>Privacy Policy           Terms of Service           Cookies</div>
         </div>
        </div>
         
     </div>
        
        
    );
};

export default Footer;