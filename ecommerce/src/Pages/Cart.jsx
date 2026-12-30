import {Link} from "react-router-dom";
import {ShoppingBag, ArrowLeft} from "lucide-react";
import {useCart} from "../context/CartContext";
import CartItem from "../Components/Cartitem";

function cart() {

  const {cart, totalItems, totalPrice, clearCart} = useCart();

  if (cart.length === 0){
    return (
      <main>
        <ShoppingBag/>
        <h2>Your cart is empty</h2>
        <p>You haven't added any products yet</p>
        <Link>
        <ArrowLeft/>
        </Link>
      </main>
    )
  }

  return (
    <main>
      <div>
        <h1></h1>
        <button>Clear Cart</button>
      </div>

      <div>
        <div>
          <CartItem/>
        </div>

        <div>
          <h2></h2>
          <div>
            <div>
              <span></span>
              <span></span>
            </div>
            <div>
              <span></span>
              <span></span>
            </div>
          </div>

          <div>
            <span></span>
            <span></span>
          </div>

          <button>Proceed to Checkout</button>

          <Link>Continue Shopping</Link>
        </div>
      </div>
    </main>
  )
}

export default cart