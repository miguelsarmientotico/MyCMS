import apiRest from "../AxiosInstance";

export const getAllTroubleShooting = async (token: any) => {
  return apiRest.get(`/troubleshooting/getAll`, {
    headers: {
      'Authorization': "Bearer " + token
    }
  })

}
