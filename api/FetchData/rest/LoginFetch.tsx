import apiRest from "../AxiosInstance";
import { mainLevel } from "./LevelsFetch";


export const sendLoginRequest = async (email: any, password: any) => {
  return apiRest.post("/login?system_type=1", {}, {
    auth: {
      username: email,
      password: password,
    }
  })
}

export const singInWithTokenAzure = (idToken: any, accessToken: any) => {
  return apiRest.post("/microsoft/login", {
    token_id: idToken,
    acces_token: accessToken
  }, {
    headers: {
      accept: '*/*',
      'Content-Type': 'application/json'
    }
  })
}

export const getLevelsMainTree = (token: any) => {
  return apiRest.get(`/levelEspecificRecursive/${mainLevel}`, {
    headers: {
      'Authorization': "Bearer " + token
    }
  })
}


export const getPermissionsAndRoles = (token: any) => {
  return apiRest.get(`/user/permission`, {
    headers: {
      'Authorization': "Bearer " + token
    }
  }).then((response:any)=>{
     return permissionsAndRoles(response.data.data);
  });
}


const permissionsAndRoles = (data:{permissions: any[], roles: any[]})=>{
  let permissions = data.permissions.map((item)=>item.slug);
  let roles = data.roles.map(item=>item.slug);
  return { permissions, roles};
}
