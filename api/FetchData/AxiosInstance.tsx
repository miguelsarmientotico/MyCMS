import axios, { AxiosRequestConfig } from "axios";

const apiRest = axios.create({
  baseURL: process.env.apiURL,
})
export default apiRest;