import { FilesStructure } from "types/UsefullTypes";
import { MenuItem } from "primereact/menuitem";
import { EnumInteractivoType } from "types/interactivo/InteractivoProcedure";
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_INSTRUCTIVOS_OPERACIONEALES, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_PLANTA_VIRTUAL } from "types/FolderTypes";
import Router from "next/router";

export const typeDocumentImgItemsRedirect = (file: FilesStructure, items: MenuItem) => {
  const redirectType = imgAndRedirectTypeDocument(file);

  if (redirectType) {
    const { isRedirect, redirect } = redirectType;
    if (isRedirect) {
      addItemOpen(items, redirect);
    }
    return redirectType
  }
  return null;

}


const imgAndRedirectTypeDocument = (file: FilesStructure): null | {
  imgSrc: string,
  isRedirect: boolean;
  redirect: () => void,
} => {

  switch (file.documentType) {
    case TIPO_DOCUMENTO_CARPETA_CONTENEDORA:
      if (file.is_pdf == true && file.is_video == false)

        return {
          imgSrc: "/folder/fLigthGray.svg",
          redirect: () => { },
          isRedirect: false
        }
      else if (file.is_pdf == false && file.is_video == true) {
        return {
          imgSrc: "/folder/fDarkGray.svg",
          redirect: () => { },
          isRedirect: false
        }
      }

      else
        return {
          imgSrc: "/folder/fLigthGray.svg",
          redirect: () => { },
          isRedirect: false
        }

    case TIPO_INTERACTIVO:
      return {
        imgSrc: "/folder/fLigthBlue.svg",
        redirect: () => redirectInteractivoEquipo(file),
        isRedirect: true
      }

    case TIPO_PIDS:
      return {
        imgSrc: "/folder/fPurple.svg",
        redirect: () => redirectPids(file),
        isRedirect: true
      }

    case TIPO_PFD:
      return {
        imgSrc: "/folder/fRed.svg",
        redirect: () => redirectPfds(file),
        isRedirect: true
      }

    case TIPO_PLANTA_VIRTUAL:
      return {
        imgSrc: "/folder/fDarkGreen.svg",
        redirect: () => redirectPlantaVirtual(file),
        isRedirect: true
      }

    case TIPO_INSTRUCTIVOS_OPERACIONEALES:
      return {
        imgSrc: "/folder/fLigthGray.svg",
        redirect: () => {},
        isRedirect: false
      }

    default:
      return null;
  }
}

// Agrega la opcion de Abrir al Menu
const addItemOpen = (items: MenuItem, redirect: () => void) => {
  let opciones: any = items[0];
  let item = {
    label: 'Abrir',
    icon: 'pi pi-folder-open',
    command: () => {
      redirect();
    }
  };
  opciones.items.unshift(item);
}


const redirectInteractivoEquipo = (file: FilesStructure) => {
  const url = { pathname: '/admin/interactivos/equipos', query: { id: file.id } };
  Router.push(url);
}

const redirectPids = (file: FilesStructure) => {
  const url = { pathname: '/admin/interactivos/procedures', query: { file: file.id, type: EnumInteractivoType.PIDS } };
  Router.push(url);
}

const redirectPfds = (file: FilesStructure) => {
  const url = { pathname: '/admin/interactivos/procedures', query: { file: file.id, type: EnumInteractivoType.PFD } }
  Router.push(url);
}

const redirectPlantaVirtual = (file: FilesStructure) => {
  const url = { pathname: '/admin/interactivos/plantasvirtuales', query: { file: file.id } };
  Router.push(url);
}



