import { MenuItem } from "primereact/menuitem";
import { ItemData } from "./pids";

// Active Class
const style = { 'background': '#0f6b82' };


export const activeClassMenuBar = (itemsMenu: MenuItem[], path: any, items: ItemData[]) => {
    for (let i = 0; i < items.length; i++) {
        let status = activeClass(items[i], path, itemsMenu[i]);
        if (status) {
            itemsMenu[i].style = style;
        }
    }
}

export const tituloNavbar = (path: any, items: ItemData[]) => {
    for (let i = 0; i < items.length; i++) {
        let name = search(items[i], path, items[i]);
        if (name) {
            return name;
        }
    }
    return null;
}
export const tituloNavbarPFD= (path: any, items: ItemData[]) => {
    for (let i = 0; i < items.length; i++) {
        let name = searchPFD(items[i], path, items[i]);
        if (name) {
            return name;
        }
    }
    return null;
}

const activeClass = (data: ItemData, path: any, itemMenu: MenuItem) => {
    if (!data.items || data.items.length == 0) {
        if (data.url == path) {
            itemMenu.style = style;
            return true;
        } else {
            return false;
        }
    }
    for (let i = 0; i < data.items.length && itemMenu.items; i++) {
        let status = activeClass(data.items[i], path, itemMenu.items[i]);
        if (status) {
            itemMenu.style = style;
            return true;
        }
    }
    return false;
}
const search = (data: ItemData, path: any, dataParent: ItemData): any => {
    if (!data.items || data.items.length == 0) {
        // console.log(data.url, path, data.url == path);
        if (data.url == path) {
            return dataParent.label;

        } else {
            return null;
        }
    }
    for (let i = 0; i < data.items.length; i++) {
        let name = search(data.items[i], path, data);
        if (name) {
            return name;
        }
    }
    return null;
}
const searchPFD = (data: ItemData, path: any, dataParent: ItemData): any => {
    if (!data.items || data.items.length == 0) {
        // console.log(data.url, path, data.url == path);
        if (data.url == path) {
            return data.label;

        } else {
            return null;
        }
    }
    for (let i = 0; i < data.items.length; i++) {
        let name = searchPFD(data.items[i], path, data);
        if (name) {
            return name;
        }
    }
    return null;
}
