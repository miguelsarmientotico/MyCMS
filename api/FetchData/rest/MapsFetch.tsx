import apiRest from "../AxiosInstance";

export const getShapes = (id: any, token: any) => {
  return apiRest.get(`/maps/mapShapes/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  })
}