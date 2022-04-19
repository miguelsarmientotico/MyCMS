import axiosInstance from "../evaluations/AxiosInstance";


export const deleteActionById = async (id: any, token: any) => {
  return axiosInstance.delete(`/actions/delete/${id}`, {
      headers: {
          'Authorization': `Bearer ${token}`,
      }
  });
}

export const createAction = async (action: any, token: any) => {
  return axiosInstance.post(`/actions/create`, action,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          }
      });
}

export const editActionById = async (id: any, map: any, token: any) => {
  return axiosInstance.post(`/actions/update/${id}`, map,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          },
      }
  );
}
