//import apiRest from "../AxiosInstance";
import apiRest from "../evaluations/AxiosInstance";
import { ItemPidsDTO } from "api/Utils/MenuPIDS";

export const getNavbarPIDS = (token: any) => {
  return apiRest.get(`/icons`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response: any) => {
    return dataRpta();
  });
}

const dataRpta = () => {
  const data: ItemPidsDTO[] = [
      {
          id: 82,
          name: "Planta Concentradora",
          items: [{
              id: 83,
              name: "Transporte de Acopio",
              items: [
                  {
                      id: 1,
                      name: "Alarma",
                      count: 1,
                      parent_file_id: 1319
                  },
                  {
                      id: 2,
                      name: "Enclavamiento",
                      count: 1,
                      parent_file_id: 1319
                  },
                  {
                      id: 3,
                      name: "Lazo",
                      count: 1,
                      parent_file_id: 1319
                  },

              ]
          }
          ]
      }
  ];

  return data;
}
