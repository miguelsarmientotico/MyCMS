import apiRest from "../AxiosInstance";

export const getEquipoInteractivoById = async (id: any, token: any) => {
    return apiRest.get(`/equipments/getEspecific/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
}
export const getEquipoInteractivoPartesById = async (id: any, token: any) => {
    return apiRest.get(`/equipments/getEspecific/${id}?all=1`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    }).then((response: any) => {
        return response.data.data;
    })
}


export const getEquiposInteractivos = async (file_id: any, token: any) => {
    let url = '/equipments/getAll';
    if (file_id) {
        url = `/equipments/getFileEquipment/${file_id}`;
    }
    return apiRest.get(url, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
}

export const updateEquipoInteractivo = async (id: any, body: any, token: any) => {
    return apiRest.post(`/equipments/update/${id}`, body, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    })
}

export const updateEquipoDocuments = async (id: any, body: any, token: any) => {
    return apiRest.put(`/equipments/updateFilesEquipment/${id}`, body, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    })
}


export const getEquipoAndDetailsFiles = (id: any, token: any) => {
    return apiRest.get(`/equipments/getFilesEquipment/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    }).then((response) => {
        return response.data.data.documents;
    })
}

export const getEquipmentsAll = async (token: any) => {
    let url = '/equipments/getAll';
    return apiRest.get(url, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    }).then((response)=>{
        let equipments = append_code_name(response.data.data);
        return equipments;
    })
}




const append_code_name = (equipments: any[]) => {
    return equipments.map((data: any) => {
      let code_name = data.name;
      if (data.code) {
        code_name = `(${data.code}) `+ code_name;
      }
      return { ...data, code_name }
    })
  }
