import axios from "axios";

const API_BASE = "https://fakestoreapi.com";

export const api = {
  getProducts: () => axios.get(`${API_BASE}/products`),
  getProduct: (id) => axios.get(`${API_BASE}/products/${id}`),
  createProduct: (product) => axios.post(`${API_BASE}/products`, product),
  updateProduct: (id, product) =>
    axios.put(`${API_BASE}/products/${id}`, product),
  deleteProduct: (id) => axios.delete(`${API_BASE}/products/${id}`),
};
