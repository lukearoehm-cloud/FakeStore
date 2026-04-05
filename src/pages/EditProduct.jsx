import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Form, Button, Container, Alert } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { api } from "../api";
import LoadingSpinner from "../components/LoadingSpinner";

const schema = yup
  .object({
    title: yup
      .string()
      .required("Title is required")
      .min(5, "Title must be at least 5 characters"),
    price: yup
      .number()
      .required("Price is required")
      .positive("Price must be greater than 0"),
    description: yup
      .string()
      .required("Description is required")
      .min(20, "Description must be at least 20 characters"),
    category: yup.string().required("Category is required"),
  })
  .required();

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onBlur",
  });

  useEffect(() => {
    api
      .getProduct(id)
      .then((res) => {
        reset(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load product");
        navigate("/products");
      });
  }, [id, reset, navigate]);

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await api.updateProduct(id, data);
      setSuccess(true);
      setTimeout(() => navigate(`/products/${id}`), 1500);
    } catch (err) {
      alert(err.message || "Failed to update product");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Container className="col-lg-8 mx-auto">
      <h2 className="mb-4">Edit Product</h2>
      {success && (
        <Alert variant="success">
          Product updated successfully! Redirecting...
        </Alert>
      )}

      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control {...register("title")} isInvalid={!!errors.title} />
          <Form.Control.Feedback type="invalid">
            {errors.title?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price ($)</Form.Label>
          <Form.Control
            type="number"
            step="0.01"
            {...register("price")}
            isInvalid={!!errors.price}
          />
          <Form.Control.Feedback type="invalid">
            {errors.price?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            {...register("description")}
            isInvalid={!!errors.description}
          />
          <Form.Control.Feedback type="invalid">
            {errors.description?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control
            {...register("category")}
            isInvalid={!!errors.category}
          />
          <Form.Control.Feedback type="invalid">
            {errors.category?.message}
          </Form.Control.Feedback>
        </Form.Group>

        <Button variant="warning" type="submit" size="lg" disabled={submitting}>
          {submitting ? "Updating..." : "Update Product"}
        </Button>
      </Form>
    </Container>
  );
}
