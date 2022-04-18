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
