import { useCart } from "../context/useCart";
import { Container, Row, Col, Table, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } =
    useCart();

  if (cart.length === 0) {
    return (
      <Container className="text-center py-5">
        <h2>Your cart is empty 🛒</h2>
        <p className="text-muted mt-3">
          Looks like you haven't added anything yet.
        </p>
        <Link to="/products">
          <Button variant="primary" size="lg" className="mt-4">
            Start Shopping
          </Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container>
      <h2 className="mb-4">Your Shopping Cart</h2>
      <Row>
        <Col lg={8}>
          <Table responsive hover bordered>
            <thead className="table-light">
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: "60px",
                          height: "60px",
                          objectFit: "contain",
                          marginRight: "15px",
                        }}
                      />
                      <div>
                        <strong>{item.title}</strong>
                      </div>
                    </div>
                  </td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline-secondary"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        −
                      </Button>
                      <span className="fw-bold px-3">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline-secondary"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </Button>
                    </div>
                  </td>
                  <td className="fw-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>

        <Col lg={4}>
          <Card className="sticky-top" style={{ top: "90px" }}>
            <Card.Body>
              <h4>Order Summary</h4>
              <hr />
              <div className="d-flex justify-content-between fs-5">
                <strong>Total Amount:</strong>
                <strong className="price">${cartTotal.toFixed(2)}</strong>
              </div>
              <Button variant="success" className="w-100 mt-4 py-3" size="lg">
                Proceed to Checkout (Demo)
              </Button>
              <Button
                variant="outline-danger"
                className="w-100 mt-2"
                onClick={clearCart}
              >
                Clear Entire Cart
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
