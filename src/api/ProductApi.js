import axios from "axios";

const BASE_URL = "https://fakestoreapi.com/products";

// GET ALL
export const getAllProducts = () => {
  return axios.get(BASE_URL);
};

// GET SINGLE
export const getSingleProduct = (id) => {
  return axios.get(`${BASE_URL}/${id}`);
};

// CREATE
export const createProduct = (data) => {
  return axios.post(BASE_URL, data);
};

// UPDATE
export const updateProduct = (id, data) => {
  return axios.put(`${BASE_URL}/${id}`, data);
};

// DELETE
export const deleteProduct = (id) => {
  return axios.delete(`${BASE_URL}/${id}`);
};
