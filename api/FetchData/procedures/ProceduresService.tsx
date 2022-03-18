import axiosInstance from "../evaluations/AxiosInstance";

export const getProcedures = (token: any) => {
  return axiosInstance.get("/procedures/getAll", {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const getProceduresByFile = (file_id:any, token: any) => {
  return axiosInstance.get(`/procedures/getFileWithProcedure/${file_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const deleteProcedureById = async (id: any, token: any) => {
  return axiosInstance.delete(`/procedures/delete/${id}`, {
      headers: {
          'Authorization': `Bearer ${token}`,
      }
  });
}

export const createProcedures = async (procedure: any, token: any) => {
  return axiosInstance.post(`/procedures/create`, procedure,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          }
      });
}

export const editProcedureById = async (id: any, procedure: any, token: any) => {
  return axiosInstance.put(`/procedures/update/${id}`, procedure,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          },
      }
  );
}
