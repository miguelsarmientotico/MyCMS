import filesLevelsInstance from "../AxiosInstance";

export const getProcedures = (token: any) => {
  return filesLevelsInstance.get("/procedures/getAll", {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const getProceduresByFile = (file_id:any, token: any) => {
  return filesLevelsInstance.get(`/procedures/getFileWithProcedure/${file_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const deleteProcedureById = async (id: any, token: any) => {
  return filesLevelsInstance.delete(`/procedures/delete/${id}`, {
      headers: {
          'Authorization': `Bearer ${token}`,
      }
  });
}

export const createProcedures = async (procedure: any, token: any) => {
  return filesLevelsInstance.post(`/procedures/create`, procedure,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          }
      });
}

export const editProcedureById = async (id: any, procedure: any, token: any) => {
  return filesLevelsInstance.put(`/procedures/update/${id}`, procedure,
      {
          headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json',
              accept: 'application/json',
          },
      }
  );
}
