//import apiRest from "../AxiosInstance";
import apiRest from "../evaluations/AxiosInstance";
import { ItemPidsDTO } from "api/Utils/MenuPIDS";
import { LEVEL_ROOT_ID } from "types/Constantes";

export const getNavbarPIDS = (token: any) => {
  return apiRest.get(`/maps/breadcrumb`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response: any) => {
    return transformNavbarData(response.data.data);
  });
}


const transformNavbarData = (data: any[]): ItemPidsDTO[] => {
  let indexRoot = data.findIndex((item: any) => item.id == LEVEL_ROOT_ID);
  if (indexRoot != -1) {
    let dataRoot = data[indexRoot];
    let menu: ItemPidsDTO[] = [];
    dataRoot.children.forEach((item: any) => {
      let menuItem = elementNavbar(item);
      menu.push(menuItem);
    })
    return menu;
  }
  else {
    return [];
  }
}


const elementNavbar = (data: any): ItemPidsDTO => {
  if (data.files && data.files.length > 0) {
    let maps: any[] = data.files[0].maps;
    let mapsDto: ItemPidsDTO[] = maps.map((item: any) => {
      let itemDto: ItemPidsDTO = {
        id: item.type.id,
        name: item.type.title,
        parent_file_id: item.file_id
      }
      return itemDto;
    })

    return {
      id: data.id,
      name: data.name,
      items: mapsDto
    }
  }
  else if (data.children && data.children.length > 0) {
    let items: ItemPidsDTO[] = [];
    data.children.forEach((i: any) => {
      let item = elementNavbar(i);
      items.push(item);
    });

    return {
      id: data.id,
      name: data.name,
      items: items,
    }

  } else {
    return {
      id: data.id,
      name: data.name
    }
  }
}

