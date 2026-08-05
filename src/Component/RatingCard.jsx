const RatingCard = () => {
  return (
    <div className="bg-purple-700 w-auto pt-8 pb-8 pl-3 pr-3 mt-20 text-center">
      <div className="grid grid-cols-3 items-center text-white justify-center divide-x divide-white">

        <div className="px-4">
          <h2 className="text-3xl font-bold">50K+</h2>
          <p>Active Users</p>
        </div>

        <div className="px-4">
          <h2 className="text-3xl font-bold">200+</h2>
          <p>Premium Tools</p>
        </div>

        <div className="px-4">
          <h2 className="text-3xl font-bold">4.9</h2>
          <p>Rating</p>
        </div>

      </div>
    </div>
  );
};

export default RatingCard;
