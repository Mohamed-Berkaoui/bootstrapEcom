import PropTypes from "prop-types";
import { useContext } from "react";
import { Button, Card } from "react-bootstrap";
import { cartContext } from "../utils/CartStore";

function ProductCard({ product }) {
  const { cart, setCart } = useContext(cartContext);

  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={product.image} height={200} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>{product.price} dh</Card.Text>
        <Button
          variant="primary"
          onClick={() =>
            setCart(
              cart.find((ele) => ele.product.id == product.id)
                ? cart.map((ele) =>
                    ele.product.id == product.id
                      ? { ...ele, qty: ele.qty + 1 }
                      : ele
                  )
                : [...cart, { product: product, qty: 1 }]
            )
          }
        >
          Go somewhere
        </Button>
      </Card.Body>
    </Card>
  );
}

ProductCard.propTypes = {
  product: PropTypes.object,
};

export default ProductCard;
