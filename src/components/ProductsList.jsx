import ProductCard from "./ProductCard";
import useFetchProducts from "../utils/useFetchProducts";
import PropTypes from "prop-types";

function ProductsList({search}) {

    const {products}=useFetchProducts()
  return (
    <div className="d-flex flex-wrap gap-4 justify-content-center py-4">
      {products.filter(p=>p.title.toLowerCase().includes(search)).map((prod) => (
        <ProductCard key={prod.id} product={prod} />
      ))}
    </div>
  );
}


ProductsList.propTypes={
    search:PropTypes.string
}
export default ProductsList;
