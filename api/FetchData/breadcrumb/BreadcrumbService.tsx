//import apiRest from "../AxiosInstance";
import apiRest from "../evaluations/AxiosInstance";
/*
{{apiUrl}}/general/breadcrumb/49?model=3&type=1
1: File, 2: Level, 3: equipos, 4: planos, 5: plantas , 6: Procedimiento
1: recursivo, 2: sin recursion
*/
export const getBreadcrumbEquipment = (idEquipment: any, token: any) => {

  return apiRest.get(`general/breadcrumb/${idEquipment}?model=3&type=1`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response:any)=>response.data.data);
}

export const getBreadcrumbProcedure = (idProcedure: any, token: any) => {

  return apiRest.get(`general/breadcrumb/${idProcedure}?model=6&type=2`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response:any)=>response.data.data).catch(()=> []);
}

