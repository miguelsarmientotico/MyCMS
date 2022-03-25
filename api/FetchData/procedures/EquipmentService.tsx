import axiosInstance from "../evaluations/AxiosInstance";

export const deleteEquipmentById = async (id: any, token: any) => {
  return axiosInstance.delete(`/equipments/delete/${id}`, {
      headers: {
          'Authorization': `Bearer ${token}`,
      }
  });
}

export const createEquipment = async (map: any, token: any) => {
  return axiosInstance.post(`/equipments/create`, map,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          }
      });
}
