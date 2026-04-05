import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Container className="text-center py-5">
      <h1 className="display-4 mb-4">Welcome to FakeStore</h1>
      <p className="lead mb-4">
        Your modern demo e-commerce platform built with React, React Router,
        React Bootstrap, and FakeStoreAPI.
      </p>
      <p className="text-muted mb-5">
        <strong>Note:</strong> This is a mock API. Add/Edit/Delete operations
        return success but do not persist changes permanently.
      </p>
      <Link to="/products">
        <Button variant="primary" size="lg" className="px-5">
          Browse All Products
        </Button>
      </Link>
    </Container>
  );
}
