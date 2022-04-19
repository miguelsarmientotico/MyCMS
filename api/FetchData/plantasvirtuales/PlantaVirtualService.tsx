import axiosInstance from "../evaluations/AxiosInstance";

export const getPlants = (token: any) => {
  return axiosInstance.get("/plants/getAllPlants", {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const getPlantsByFile = (file_id:any, token: any) => {
  return axiosInstance.get(`/plants/getFilePlant/${file_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}


export const deletePlantById = async (id: any, token: any) => {
  return axiosInstance.delete(`/plants/delete/${id}`, {
      headers: {
          'Authorization': `Bearer ${token}`,
      }
  });
}

export const createPlant = async (plant: any, token: any) => {
  return axiosInstance.post(`/plants/createPlant`, plant,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          }
      });
}

export const editPlantById = async (id: any, plant: any, token: any) => {
  return axiosInstance.post(`/plants/updatePlant/${id}`, plant,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          },
      }
  );
}

export const getPlantById = async (id: any, token: any) => {
  return axiosInstance.get(`/plants/getEspecificPlant/${id}`, {
      headers: {
          'Authorization': `Bearer ${token}`,
      }
  });
}