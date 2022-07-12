import apiRest from "../AxiosInstance";
import { mainLevel } from "./LevelsFetch";

export const getFilesById = async (id: any, token: any) => {
  return apiRest.get(`/fileEspecific/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
}

export const getFilesRecursive = async (id: any, token: any) => {

  return apiRest.get(`/fileEspecificRecursivo/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
}


export const getAllPath = async (id: any, token: any) => {
  return apiRest.get(`/fileEspecific/navigation/`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
}

export const getBreadCrumByFileID = async (id: any, token: any) => {
  return apiRest.get(`/levelAndFile/levelWithFileBreadcrumb/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    },
    params: {
      tipo: 2
    }
  })
}

export const getBreadCrum = async (id: any, param: any, token: any) => {
  let sid = id == null ? mainLevel : id;
  return apiRest.get(`/levelAndFile/levelWithFileBreadcrumb/${sid}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    },
    params: {
      tipo: param
    }
  })
}

export const getFilesByIdRecursisve = async (id: any, token: any) => {
  return apiRest.get(`/fileEspecificRecursivo/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
}

export const updateTypeFolder = async (id: any, newType: any, token: any) => {
  return apiRest.put(`/updateFile/${id}`, newType, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  })
}

export const getAllIcons = (token: any) => {
  return apiRest.get(`/icons`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  })
}

export const updateFileStoreData = (id: any, body: any, token: any) => {
  return apiRest.put(`/updateFileStore/${id}`, body, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  })
}

export const createFolderRequest = (body: any, token: any) => {
  return apiRest.post(`/createFiles`, body, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  })
}
export const getDocumentsSearch = async (value: string, token: any) => {
  return apiRest.get(`/files/search-type?documentType=2&search=${value}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  }).then(response => {
    return response.data.data
  })
}
