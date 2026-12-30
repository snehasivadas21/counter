import { Link } from "react-router-dom"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useCart } from "../context/CartContext"

function Cartitem({item}) {
  const {updateQuantity, removeFromCart} = useCart();

  return (
    <div>
      <Link>
        <img src="" alt="" />
      </Link>

      <div>
        <Link></Link>
        <p></p>
        <p></p>
      </div>

      <div>
        <button onClick={()=> updateQuantity()}>
          <Minus/>
        </button>

        <span></span>

        <button onClick={()=> updateQuantity()}>
          <Plus/>
        </button>
      </div>

      <div>
        <span></span>
        <button>
          <Trash2/>
        </button>
      </div>
    </div>
  )
}

export default Cartitem