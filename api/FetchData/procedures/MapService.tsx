import axiosInstance from "../evaluations/AxiosInstance";

export const getMaps = (token: any) => {
  return axiosInstance.get("/maps/getAll", {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const getMapById = async (id: any, token: any) => {
  return axiosInstance.get(`/maps/getEspecific/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response) => {

    let images = response.data.data.attachments;
    mapDataTitleDescription(images);
    return response.data.data;
  })
}

const mapDataTitleDescription = (images: any[]) => {
  images.forEach(item => {
    item.title = item.name;
    item.description = item.format;
  });
}

export const getMapTypes = (token: any) => {
  return axiosInstance.get("/map-types/getAll", {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const getMapsByProcedure = (procedure_id: any, token: any) => {
  return axiosInstance.get(`/maps/procedureMap/${procedure_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const deleteMapById = async (id: any, token: any) => {
  return axiosInstance.delete(`/maps/delete/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    }
  });
}

export const createMap = async (map: any, token: any) => {
  return axiosInstance.post(`/maps/create`, map,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      }
    });
}

export const editMapById = async (id: any, map: any, token: any) => {
  return axiosInstance.post(`/maps/update/${id}`, map,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
    }
  );
}

export const getProcedureByIdType = (fileId: any, typeId: any, token: any) => {
  return axiosInstance.get(`/procedures/getProcedureFile/${fileId}?type=${typeId}`,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
    })
}

export const getMapInfoById = (id: any, token: any) => {
  return axiosInstance.get(`/maps/getEspecific/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  })
}

export const getShapesFromByMapID = (id: any, token: any) => {
  return axiosInstance.get(`/maps/mapShapes/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  })
}