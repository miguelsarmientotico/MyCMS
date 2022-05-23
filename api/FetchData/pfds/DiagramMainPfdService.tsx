import { bounds } from "leaflet";
import apiRest from "../evaluations/AxiosInstance";

export const getMapsPfd = (token: any) => {
  return apiRest.get(`/maps/getallType/4`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response: any) => {
    let maps = response.data.data
    parseJsonAndMapper(maps);
    return maps;
  });
}

export const editMapUbication = async (id: any, body: any, token: any) => {
  let data = mapperDto(body);
  return apiRest.post(`/maps/update/${id}`, data, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  });
}

export const resetMapUbication = async (id: any, token: any) => {
  let data = {
    location: "",
    coordinates: "",
    color: ""
  };
  return apiRest.post(`/maps/update/${id}`, data, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  });
}


const parseJsonAndMapper = (data: any) => {
  data.forEach((shape: any) => {
    if (shape.coordinates) {
      shape.coordinates = JSON.parse(shape.coordinates);
    }
    shape.color_shape = shape.color;
    shape.coordinates_shape = shape.coordinates;
  });
}


const mapperDto = (body: any) => {
  let data: any = {};
  if (body.color_shape) {
    data.color = body.color_shape;
  }
  if (body.location) {
    data.location = body.location;
  }
  if (body.coordinates_shape) {
    data.coordinates = JSON.stringify(body.coordinates_shape);
  }

  return data;
}