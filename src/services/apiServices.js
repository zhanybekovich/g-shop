import api from "./api";

export async function getAppInfo() {
  try {
    const res = await api.get("/app-info");
    return res.data.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getBanners() {
  try {
    const res = await api.get("/banners");
    return res.data.data;
  } catch (error) {
    console.log(error);
    throw new Error(error);
  }
}

export async function getProducts(page = 1) {
  try {
    const res = await api.get(`/products?page=${page}`);
    return res.data; // возвращаем весь ответ (data, meta, links)
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function getPage(slug) {
  try {
    const res = await api.get(`/${slug}`);
    return res.data.data;
  } catch (error) {
    console.log(error);
    throw new Error(error);
  }
}

export async function getCategories() {
  try {
    const res = await api.get("/categories");
    return res.data.data;
  } catch (error) {
    console.log(error);
    throw new Error(error);
  }
}

export async function getProduct(slug) {
  try {
    const res = await api.get(`/products/${slug}`);
    console.log(res);
    return res.data.data;
  } catch (error) {
    console.log(error);
  }
}
