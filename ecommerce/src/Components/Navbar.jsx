import {Link} from "react-router-dom";
import { ShoppingCart, Store } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
    const {totalItems} = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between ">
            <Link>
            <Store/>
            <span>Shop</span>
            </Link>

            <nav>
                <Link>Products</Link>
                <Link>
                <ShoppingCart/>
                <span>Cart</span>
                {totalItems > 0 && (
                    <span></span>
                )}
                </Link>
            </nav>
        </div>
    </header>
  )
}

export default Navbar