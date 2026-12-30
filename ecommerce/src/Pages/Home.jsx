import { useEffect, useState } from "react";
import SearchBar from "../Components/Searchbar";
import ProductCard from "../Components/Productcard";

function home() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    const fetchProduct = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        setProducts(data.products);
        
      } catch (error) {
        setError(error.message)

      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  },[]);

  const filteredProducts = products.filter((product) => product.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
   <main>
    <div>
      <div>
        <h1>All Products</h1>
        <p>

        </p>
      </div>

      <SearchBar/>
    </div>

    {loading && (
      <div>
        <div></div>
      </div>
    )}
    
    {error && (
      <div></div>
    )}

    {!loading && !error && filteredProducts.length === 0 && (
      <div>

      </div>
    )}

    {!loading && !error && filteredProducts.length > 0 && (
      <div>
        
      </div>
    )}


   </main>
  )
}

export default home