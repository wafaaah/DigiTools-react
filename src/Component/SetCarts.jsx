
import PremiumCards from './PremiumCards';

const SetCarts = ({carts, setCarts}) => {
    return (
        <div>
            
             <div>
                <PremiumCards carts={carts} setCarts={setCarts}></PremiumCards>
                

            </div>
 
        </div>
    );
};

export default SetCarts;