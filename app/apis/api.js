import { create } from "apisauce";
import cache from "../../utility/cache";

const api = create({
  baseURL: "http://localhost:3900/api/",
  // baseURL: "https://gemlog.herokuapp.com/api/",
  headers: {
    Accept: "multipart/form-data",
  },
});

// const get = api.get;
// api.get = async (url, params, axiosConfig) => {
//   const res = await get(url, params, axiosConfig);
//   if (res.ok) {
//     cache.store(url, res.data);
//     return res;
//   }
//   const data = await cache.get(url);
//   return data ? { ok: true, data: data } : res;
// };

export default api;
