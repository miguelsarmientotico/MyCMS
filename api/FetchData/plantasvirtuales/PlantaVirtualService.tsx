import { ICoordenada } from "components/admin/plantasvirtuales/Location/MapVirtualEdit";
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

export const getPlantTransformJson = (token: any) => {
  return axiosInstance.get("/plants/getAllPlants", {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then(response => {

    let plants: any[] = response.data.data;
    plants.forEach((planta: any) => {
      if (planta.coordinates_plant) {
        planta.coordinates_plant = JSON.parse(planta.coordinates_plant);
      }
    })

    return plants;
  });
}

export const getPlantsByFile = (file_id: any, token: any) => {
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

export const editPlantLocationById = async (id: any, form:{ coordenada: ICoordenada, name: string}, token: any) => {
  let data = {
    coordinates_plant: stringityCoordenada(form.coordenada),
    name: form.name
  };
  return axiosInstance.post(`/plants/updatePlant/${id}`, data,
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

export const getPlantByIdEquipments = async (id: any, token: any) => {
  return axiosInstance.get(`/plants/getEspecificPlant/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    }
  }).then((response)=>{
    return response.data.data.equipments;
  });
}

const stringityCoordenada = (coordenada: ICoordenada) => {
  let data = ""
  if (coordenada.latitud && coordenada.longitud) {
    data = JSON.stringify(coordenada);
  }
  return data;
}