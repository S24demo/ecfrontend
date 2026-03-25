import axios from "axios";

const API = axios.create({
  baseURL: "https://ecbackend-production-7a69.up.railway.app/api"
});

export default API;
