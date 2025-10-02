import axios from "axios";
import { useEffect, useState } from "react";


function useFetchProducts() {
      const [products, setProducts] = useState([]);
    
      useEffect(() => {
        axios
          .get("http://localhost:3000/products")
          .then((res) => setProducts(res.data))
          .catch((e) => console.log(e));
      }, []);
  return {products,setProducts}
}

export default useFetchProducts