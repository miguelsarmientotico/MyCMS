import axiosInstance from "../evaluations/AxiosInstance";

export const createFile = async (file: any, token: any) => {
  return axiosInstance.post(`/createFiles`, file,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          }
      });
}

export const updateFileById = async (id: any, newType: any, token: any) => {
    return axiosInstance.put(`/updateFile/${id}`, newType, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      }
    })
  }
  

export const deleteFileById = async (id: any, token: any) => {
    return axiosInstance.delete(`/deleteFile/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
  }
  