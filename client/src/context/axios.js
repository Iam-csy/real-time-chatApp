import axios from "axios";
import { getApiBaseUrl } from "../config/env.js";

const api = axios.create({
  baseURL: getApiBaseUrl(),
  withCredentials: true,
});

export default api;
