//import apiRest from "../AxiosInstance";
import apiRest from "../evaluations/AxiosInstance";

export const getBreadcrumbEquipment = (idEquipment: any, token: any) => {

  return apiRest.get(`general/breadcrumb/${idEquipment}?model=3&type=1`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response:any)=>response.data.data);
}
