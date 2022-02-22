import apiRest from "../AxiosInstance";
export const mainLevel = 117;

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




