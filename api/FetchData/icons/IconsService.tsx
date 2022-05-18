import axiosInstance from "../evaluations/AxiosInstance";

export const getIcons = (token: any) => {
    return axiosInstance.get("/icons", {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            accept: 'application/json',
        }
    }).then((response: any) => response.data.data);
}


export const deleteIconById = async (id: any, token: any) => {
    return axiosInstance.delete(`deleteIconStorage/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}


export const createIcons = async (iconsFile: File[], token: any) => {
    return Promise.all(iconsFile.map((file: File) => {
        let formData = new FormData();
        formData.append("icons[]", file)
        return createIcon(formData, token);
    }));

}

const createIcon = async (formData: FormData, token: any) => {
    return axiosInstance.post(`/createIconStorage`, formData,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            }
        });
}


