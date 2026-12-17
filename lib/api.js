import axios from "axios";

const api = axios.create({ baseURL: "https://fakestoreapi.com", timeout: 12000 });

export async function getProducts() {
  const { data } = await api.get("/products");
  if (!Array.isArray(data)) throw new Error("The product catalog returned an invalid response.");
  return data;
}
export async function getProduct(id) {
  const productId = Number(id);
  if (!Number.isInteger(productId) || productId < 1) throw new Error("Invalid product ID.");
  const { data } = await api.get(`/products/${productId}`);
  if (!data || typeof data !== "object" || !data.id) throw new Error("Product not found.");
  return data;
}
export async function getCategories() {
  const { data } = await api.get("/products/categories");
  if (!Array.isArray(data)) throw new Error("The category list returned an invalid response.");
  return data;
}
export async function getCategoryProducts(category) {
  const { data } = await api.get(`/products/category/${encodeURIComponent(category)}`);
  if (!Array.isArray(data)) throw new Error("The category products returned an invalid response.");
  return data;
}
