import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { ArrowLeft, ShoppingCart, Star, PackageCheck } from "lucide-react"
import { useCart } from "../context/CartContext"

function Productdetails() {
  const {id} = useParams();
  const {addToCart} = useCart();

  const [product, setProducts] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`)
        const data = await res.json();
        setProducts(data);
        setSelectedImage(data.thumbnail);

      } catch (error) {
        setError(error.message)

      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  },[id]);

  if (loading) {
    return (
      <div>
        <div></div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div>
        <p></p>
        <Link>Back to Products</Link>
      </div>
    )
  }

  return (
    <main>
      <Link>
        <ArrowLeft/>
        Back to Products
      </Link>

      <div>
        <div>
          <div>
            <img src="" alt="" />
          </div>

          {product.images?.length > 1 && (
            <div>
              {product.images.map((img,idx) => (
                <button>
                  <img src="" alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <span></span>
          <h1></h1>

          {product.brand && (
            <p>
              <span></span>
            </p>
          )}
        </div>

        <div>
          <span>
            <Star/>
          </span>

          <span>
            <PackageCheck/>
          </span>
        </div>

        <p></p>

        <div>
          <span></span>
          <button onClick={() => addToCart(product)}>
            <ShoppingCart/>
            Add to Cart
          </button>
        </div>


      </div>
    </main>
  )
}

export default Productdetails