import bannerImg from '../asssets/banner.png'
import Circle from '../asssets/Circle.png'
import Play from '../asssets/Play.png'
const Banner = () => {
  return (
    <div className="grid grid-cols-2 items-center mt-12 gap-12">
      <div className="space-y-6">
        <div className="inline-flex items-center bg-gray-200 rounded-full p-2 space-x-3 ">
          <img className="w-auto" src={Circle} alt="" />
          <span className='text-purple-500'> New: AI-Powered Tools Available</span>
         
        </div>
        <h1 className="text-5xl font-bold">
          Supercharge Your
          <br />
          Digital Workflow
        </h1>
        <p className="text-gray-500">
          Access premium AI tools, design assets, templates, and productivity
          <br />
          software—all in one place. Start creating faster <br />
          today. Explore Products
        </p>
        <div className="flex justify-baseline items-start gap-4">
           <button className="btn bg-purple-500 rounded-full text-white">Explore Products</button>
          <button className="btn border-purple-700 rounded-full text-purple-700">
            <img src={Play} alt="" />
            Watch Demo</button>
        </div>
               
      </div>
      <div>
        <img className='max-h-[500px] w-auto rounded-2xl' src={bannerImg} alt="" />
      </div>
    </div>
  );
};

export default Banner;
