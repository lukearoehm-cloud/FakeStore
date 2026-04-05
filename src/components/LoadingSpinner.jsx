import Spinner from "react-bootstrap/Spinner";

export default function LoadingSpinner() {
  return (
    <div className="text-center my-5">
      <Spinner animation="border" variant="primary" />
      <p className="mt-2">Loading products...</p>
    </div>
  );
}
