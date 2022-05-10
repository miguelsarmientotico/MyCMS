import axiosInstance from "../evaluations/AxiosInstance";


export const deleteImageById = async (id: any, token: any) => {
    return axiosInstance.delete(`/attachment/deleteES/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}

export const createImage = async (image: any, token: any) => {
    return axiosInstance.post(`/attachment/createES`, image,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            }
        }).then((response) => {
            let item = response.data.data;
            item.title = item.name;
            item.description = item.format;
            return response;
        });
}

export const editImageById = async (id: any, map: any, token: any) => {
    return axiosInstance.post(`/attachment/updateES/${id}`, map,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            },
        }
    ).then((response) => {
        let item = response.data.data;
        item.title = item.name;
        item.description = item.format;
        return response;
    });;;
}
