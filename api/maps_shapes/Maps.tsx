import axiosInstance from "../FetchData/evaluations/AxiosInstance";

export const getMapWithShape = (map_id:any, token:any) => {
  return axiosInstance.get(`/maps/mapShapes/${map_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}