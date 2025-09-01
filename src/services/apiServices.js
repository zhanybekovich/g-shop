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

export async function getProducts() {
  try {
    const res = await api.get("/products");
    return res.data.data;
  } catch (error) {
    console.log(error);
    throw new Error(error);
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
