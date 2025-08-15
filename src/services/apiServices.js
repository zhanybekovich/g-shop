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
