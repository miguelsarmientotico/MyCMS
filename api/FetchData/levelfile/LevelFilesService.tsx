import filesLevelsInstance from "../AxiosInstance";

export const getLevel = (id: any, token: any) => {
  return filesLevelsInstance.get("/levelEspecific/" + id, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const getBreadCrum = (id: any, params: any, token: any) => {
  return filesLevelsInstance.get("/levelAndFile/breadcrumb/" + id,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
      params: {
        tipo: params
      }
    }
  );
}

export const getBreadCrumEvaluations = (id: any, params: any, token: any) => {
  return filesLevelsInstance.get("/levelAndFile/levelWithFileBreadcrumb/" + id,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
      params: {
        tipo: params
      }
    }
  );
}

