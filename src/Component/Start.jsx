import users from '../asssets/users.png';
import rocket from '../asssets/rocket.png';
import packages from '../asssets/packages.png';
const Start = () => {
    return (
        <div className="bg-blue-50 mt-16 py-20">

            <div className="px-20">

                <div className="text-4xl flex justify-center text-center">
                    Get Started in 3 Steps
                </div>

                <p className="flex justify-center text-center mt-4">
                    Start using premium digital tools in minutes, not hours.
                </p>

                <div className="grid grid-cols-3 gap-6 mt-12 px-30">

                    <div className="card shadow-2xl flex flex-col items-center justify-center text-center w-73 h-80 bg-white">
                        <div>
                            <img src={users} />
                        </div>
                        <h3 className="text-xl font-bold">Create Account</h3>
                        <p className="text-gray-500 text-sm mt-3">
                            Sign up for free in seconds. No credit card
                            <br />
                            required to get started.
                        </p>
                    </div>

                    <div className="card shadow-2xl flex flex-col items-center justify-center text-center w-73 h-80 bg-white">
                        <div>
                            <img src={packages} />
                        </div>
                        <h3 className="text-xl font-bold">Choose Products</h3>
                        <p className="text-gray-500 text-sm mt-3">
                            Browse our catalog and select the tools
                            <br />
                            that fit your needs.
                        </p>
                    </div>

                    <div className="card shadow-2xl flex flex-col items-center justify-center text-center w-73 h-80 bg-white">
                        <div>
                            <img src={rocket} />
                        </div>
                        <h3 className="text-xl font-bold">Start Creating</h3>
                        <p className="text-gray-500 text-sm mt-3">
                            Download and start using your premium
                            <br />
                            tools immediately.
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Start;