import axiosInstance from "../evaluations/AxiosInstance";

export const getMapWithShape = (map_id: any, token: any) => {
  return axiosInstance.get(`/maps/mapShapes/${map_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const createShape = async (shape: any, token: any) => {
  return axiosInstance.post(`/shapes/create`, shape,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      }
    });
}

export const editeShape = async (id: any, token: any) => {
  return axiosInstance.post(`/shapes/update/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  }
  );
}
export const deleteShape = async (id: any, token: any) => {
  return axiosInstance.delete(`/shapes/delete/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    }
  });
}
