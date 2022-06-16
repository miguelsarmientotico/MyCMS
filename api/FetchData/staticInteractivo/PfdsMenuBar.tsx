
import Router  from 'next/router'
import { MenuItem } from 'primereact/menuitem';
import { dataPFD } from './pfds';
import { ItemData } from './pids';
import { activeClassMenuBar, tituloNavbarPFD} from './UtilMenuHeader';

export const menuBarPFD = (idArea: any, path: any) => {
  let menu = generarMenuBar(idArea, dataPFD);
  activeClassMenuBar(menu, path, dataPFD);
  return menu;
}

const generarMenuBar = (idArea: any, items: ItemData[]) => {
  let menu: MenuItem[] = [];
  items.forEach(item => {
    let menuItem = elementMenu(item, idArea);
    menu.push(menuItem);
  })
  return menu;
}
export const tituloMenuBarPFD = (path: string) => {
  return tituloNavbarPFD(path, dataPFD);
}



const elementMenu = (data: ItemData, idArea: any): MenuItem => {
  if (!data.items || data.items.length == 0) {
    if (data.url) {
      return {
        label: data.label,
        command: () => {
          redirect(data.url, idArea);
        }
      };

    } else {
      return {
        label: data.label,
      };
    }
  }
  let items: MenuItem[] = [];
  data.items.forEach(i => {
    let item = elementMenu(i, idArea);
    items.push(item);
  })

  return {
    label: data.label,
    items: items
  };
}

const redirect = (path: any, idArea: any,) => {
  let url = `/pfds?id=${idArea}&path=${path}`;
  Router.push(url);
}