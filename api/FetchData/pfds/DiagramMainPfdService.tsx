import apiRest from "../evaluations/AxiosInstance";

export const getMapsPfd = (token: any) => {
  return apiRest.get(`/maps/procedureMap/90`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response:any) => response.data.data);
}

export const editMapUbication = async (id: any, body: any, token: any) => {
  return getMapsPfd(token);
  /*return apiRest.put(`/shapes/update/${id}`, body, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  });*/
}

const parseJson = (data: any) => {
  data.forEach((shape: any) => {
    if (shape.coordinates_shape) {
      shape.coordinates_shape = JSON.parse(shape.coordinates_shape);
    }
  });
}


