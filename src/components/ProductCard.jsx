import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={product.image}
        className="product-img"
        style={{ height: "200px", objectFit: "contain", padding: "15px" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6 text-truncate">{product.title}</Card.Title>
        <Card.Text className="price mb-3">
          ${product.price.toFixed(2)}
        </Card.Text>

        <div className="mt-auto d-flex gap-2">
          <Link to={`/products/${product.id}`} className="flex-grow-1">
            <Button variant="outline-primary" className="w-100">
              Details
            </Button>
          </Link>
          <Button variant="success" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
