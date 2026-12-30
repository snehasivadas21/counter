import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

function Productcard({product}) {
    const {addToCart} = useCart();
  return (
    <div>
        <Link>
          <img src="" alt="" />
        </Link>

        <div>
            <div>
                <span></span>
                <span>
                    <Star/>
                </span>
            </div>

            <Link></Link>

            <div>
                <span></span>
                <button onClick={() => addToCart(product)}>
                    <ShoppingCart/>
                    Add
                </button>
            </div>
        </div>

    </div>
  )
}

export default Productcard