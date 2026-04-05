import { Badge } from "react-bootstrap";
import { useCart } from "../context/useCart";

export default function CartIcon() {
  const { cartCount } = useCart();

  return (
    <div className="position-relative d-inline-block">
      🛒 Cart
      {cartCount > 0 && (
        <Badge
          bg="danger"
          className="position-absolute top-0 start-100 translate-middle"
          style={{ fontSize: "0.65rem" }}
        >
          {cartCount}
        </Badge>
      )}
    </div>
  );
}
