//import apiRest from "../AxiosInstance";
import apiRest from "../evaluations/AxiosInstance";
export const getMapWithShape = (map_id: any, token: any) => {
  return apiRest.get(`/maps/mapShapes/${map_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const getShapeById = (shape_id: any, token: any) => {
  return apiRest.get(`/shapes/getEspecific/${shape_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const createShape = async (shape: any, token: any) => {
  return apiRest.post(`/shapes/create`, shape,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      }
    });
}

export const editeShape = async (id: any, body: any, token: any) => {
  return apiRest.put(`/shapes/update/${id}`, body, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  });
}

export const deleteShape = async (id: any, token: any) => {
  return apiRest.delete(`/shapes/delete/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    }
  });
}
