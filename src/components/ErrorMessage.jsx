import Alert from "react-bootstrap/Alert";

export default function ErrorMessage({ message }) {
  return (
    <Alert variant="danger" className="mt-3">
      {message}
    </Alert>
  );
}
