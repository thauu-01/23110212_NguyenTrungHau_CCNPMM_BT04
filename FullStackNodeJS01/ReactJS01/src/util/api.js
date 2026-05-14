import instance from './axios.customize';

const createUserApi = (name, email, password) => {
  const URL_API = "/v1/api/register";
  const data = {
    name, email, password
  }

  return instance.post(URL_API, data)
}

const loginApi = (email, password) => {
  const URL_API = "/v1/api/login";
  const data = {
    email, password
  }

  return instance.post(URL_API, data)
}

const getUserApi = () => {
  const URL_API = "/v1/api/user";
  return instance.get(URL_API)
}

// Product APIs
const getAllProductsApi = () => {
  const URL_API = "/v1/api/products";
  return instance.get(URL_API)
}

const getProductByIdApi = (id) => {
  const URL_API = `/v1/api/products/${id}`;
  return instance.get(URL_API)
}

const searchAndFilterProductsApi = (params) => {
  const URL_API = "/v1/api/products/search";
  return instance.get(URL_API, { params })
}

const getProductsByCategoryApi = (category) => {
  const URL_API = `/v1/api/products/category/${category}`;
  return instance.get(URL_API)
}

const getNewProductsApi = () => {
  const URL_API = "/v1/api/products/new";
  return instance.get(URL_API)
}

const getBestSellerProductsApi = () => {
  const URL_API = "/v1/api/products/best-seller";
  return instance.get(URL_API)
}

const getPromotionProductsApi = () => {
  const URL_API = "/v1/api/products/promotion";
  return instance.get(URL_API)
}

export {
  createUserApi, 
  loginApi, 
  getUserApi,
  getAllProductsApi,
  getProductByIdApi,
  searchAndFilterProductsApi,
  getProductsByCategoryApi,
  getNewProductsApi,
  getBestSellerProductsApi,
  getPromotionProductsApi
}
