import apiRest from "../AxiosInstance";

export const getEquipoInteractivoById = async (id: any, token: any) => {
    return apiRest.get(`/equipments/getEspecific/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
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


