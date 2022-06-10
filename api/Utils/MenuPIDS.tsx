import { EnumTypeMap } from "types/map/Map";
import Router from 'next/router'
import { MenuItem } from 'primereact/menuitem';

export const transformMenuPids = (data: ItemPidsDTO[], file_content_id: any, type: number) => {
    return generarMenu(data, file_content_id, type);
}

const styleActiveClass = { 'background': '#f4f4f5' };


const generarMenu = (data: ItemPidsDTO[], file_content_id: number, type: number) => {
    let menu: MenuItem[] = [];
    data.forEach(item => {
        let menuItem = elementMenu(item, file_content_id, type);
        if (menuItem) {
            menu.push(menuItem);
        }

    })
    return menu;
}


const isActiveClass = (data: ItemPidsDTO, file_content_id: number, type: number) => {
    if (file_content_id == data.parent_file_id && type == data.id)
        return true;
    else return false;
}


const elementMenu = (data: ItemPidsDTO, file_content_id: number, type: number): MenuItem | null => {

    if (!data.items || data.items.length == 0) {
        if (data.parent_file_id) {
            if (isActiveClass(data, file_content_id, type)) {
                return {
                    label: data.name,
                    style: styleActiveClass,
                    command: () => {
                        if (data.parent_file_id) {
                            redirect(data.parent_file_id, data.id);
                        }
                    }
                };
            }
            else {
                return {
                    label: data.name,
                    command: () => {
                        if (data.parent_file_id) {
                            redirect(data.parent_file_id, data.id);
                        }
                    }
                };
            }

        }
        else {
            return null
        }
    }
    let items: MenuItem[] = [];
    let isActiveStyle = false;

    data.items.forEach(i => {
        let item = elementMenu(i, file_content_id, type);
        if (item) {
            items.push(item);
            if (item.style) isActiveStyle = true;
        }
    })
    

    if(items.length > 0){
        if (isActiveStyle) {
            return {
                style: styleActiveClass,
                label: data.name,
                items: items
            };
        }
        else {
            return {
                label: data.name,
                items: items
            };
        }
    } else {
        if (isActiveStyle) {
            return {
                style: styleActiveClass,
                label: data.name,
            };
        }
        else {
            return {
                label: data.name,
            };
        }
    }
   

}
const redirect = (file_content_id: number, type: number) => {
    switch (type) {
        case EnumTypeMap.ALARMA:
            Router.push({ pathname: "/planosInteractivos/alarmas", query: { file: file_content_id, type } })
            break;
        case EnumTypeMap.ENCLAVAMIENTO:
            Router.push({ pathname: "/planosInteractivos/enclavamientos", query: { file: file_content_id, type } })
            break;
        case EnumTypeMap.LAZO:
            Router.push({ pathname: "/planosInteractivos/lazosControl", query: { file: file_content_id, type } })
            break;
    }
}




export interface ItemPidsDTO {
    id: number;
    name: string;
    items?: ItemPidsDTO[];
    parent_file_id?: number;
}



