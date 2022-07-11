import apiRest from "../AxiosInstance";
export const mainLevel = process.env.mainLevel;

export const getMainLevelData = async (token: any) => {
  return apiRest.get(`/levelEspecific/${mainLevel}`, {
    headers: {
      'Authorization': "Bearer " + token
    }
  })
}


export const getLevelById = async (id: any, token: any) => {
  return apiRest.get(`/levelEspecific/${id}`, {
    headers: {
      'Authorization': "Bearer " + token
    }
  })
}

export const getNavigationData = async (token: any) => {
  return apiRest.get('/levelAndFile/navigation', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
}

export const updateLevelInfoById = (id: any, body: any, token: any) => {
  return apiRest.put(`/updateLevel/${id}`, body, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
}

export const deleteLevelInfoById = (id: any, token: any) => {
  return apiRest.delete(`/deleteLevel/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
}

export const createLevelRequest = (body: any, token: any) => {
  return apiRest.post(`/createLevel`, body, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
}



