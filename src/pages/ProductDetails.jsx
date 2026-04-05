import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Container, Card, Button, Modal } from "react-bootstrap";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import { api } from "../api";
import { useCart } from "../context/useCart";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.getProduct(id);
        setProduct(res.data);
      } catch (err) {
        setError(err.message || "Product not found or failed to load.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    try {
      await api.deleteProduct(id);
      alert("Product deleted successfully (mock API)");
      navigate("/products");
    } catch (err) {
      alert(err.message || "Failed to delete product");
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error || !product)
    return <ErrorMessage message={error || "Product not found"} />;

  return (
    <Container>
      <Card className="shadow">
        <div className="text-center p-4 bg-light">
          <img
            src={product.image}
            alt={product.title}
            className="product-img"
            style={{ maxHeight: "320px", objectFit: "contain" }}
          />
        </div>
        <Card.Body>
          <Card.Title as="h3">{product.title}</Card.Title>
          <h4 className="price mb-3">${product.price.toFixed(2)}</h4>
          <p>
            <strong>Category:</strong> {product.category}
          </p>
          <p className="lead">{product.description}</p>

          <div className="d-flex gap-3 mt-4 flex-wrap">
            <Button
              variant="success"
              size="lg"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </Button>

            <Link to={`/edit-product/${id}`}>
              <Button variant="warning" size="lg">
                Edit Product
              </Button>
            </Link>

            <Button
              variant="danger"
              size="lg"
              onClick={() => setShowDeleteModal(true)}
            >
              Delete Product
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>"{product.title}"</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Yes, Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
