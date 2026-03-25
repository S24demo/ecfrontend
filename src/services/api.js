import axios from "axios";

const API = axios.create({
  baseURL: "https://ecbackend-production-de82.up.railway.app/api"
});

export default API;
