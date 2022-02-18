import axios, { AxiosRequestConfig } from "axios";
import { EXAM_CHECK_DATE_ERROR } from "types/Constantes";
import { error400, error409, error501 } from "./Error";

const evaluations = axios.create({
  baseURL: process.env.apiURL,
})

evaluations.interceptors.response.use(function (response) {
  return response;
}, function ({ response }) {
  return handleErrorResponse(response);
});

const handleErrorResponse = (response: any) => {
  let errorMessage: any = "Ocurrio un error"
  
  if (response?.status == 400) {
    errorMessage = error400(response);
  } else if (response?.status == 409) {
    errorMessage = error409(response);
  } else if (response?.status == 501) {
    errorMessage = error501(response);
  } else if(response?.status == 505) {
    errorMessage = EXAM_CHECK_DATE_ERROR;
  } 
  return Promise.reject(errorMessage);
}


export default evaluations;