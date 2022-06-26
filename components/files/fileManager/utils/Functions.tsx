import { getBreadCrum, getFilesById } from "api/FetchData/rest/FilesFetch";
import { getLevelById, getMainLevelData } from "api/FetchData/rest/LevelsFetch";
import { hasPermissionRole, redirectError403 } from "api/Utils/UtilPermissions";
import { CREATE_ESPECIFIC_FILE, CREATE_FILE, CREATE_FOLDER, CREATE_LEVEL, FILE_CONTENT, LEVEL_CONTENT } from "types/Constantes";
import { OptionsButton } from "types/fileManager";

interface Authentication {
  pathname: string,
  session: any,
}
interface NameAndExtension {
  name: string,
  extension: string
}

export const getInformationLevelFile = async (id: any, type: any, auth: Authentication) => {
  if (hasPermissionRole(auth.pathname, auth.session.rol)) {
    let data = null;
    let breadcrum = null;
    if (type == FILE_CONTENT && id) {
      let request = await getFilesById(id, auth.session.accessToken);
      let payload = await request.data;
      let reqBreacrum = await getBreadCrum(id, 2, auth.session?.accessToken);
      let resp = await reqBreacrum.data;

      breadcrum = resp.data;
      data = payload.data[0]
    } else if (type == LEVEL_CONTENT && id) {
      let request = await getLevelById(id, auth.session.accessToken);
      let payload = await request.data;
      let reqBreacrum = await getBreadCrum(id, 1, auth.session?.accessToken);
      let resp = await reqBreacrum.data;

      breadcrum = resp.data;
      data = payload.data[0];
    } else {
      let request = await getMainLevelData(auth.session.accessToken);
      let payload = await request.data;
      let reqBreacrum = await getBreadCrum(id, 1, auth.session?.accessToken);
      let resp = await reqBreacrum.data;

      breadcrum = resp.data;
      data = payload.data[0];
    }
    return {
      props: { session: auth.session, data, breadcrum }
    }
  } else {
    return redirectError403();
  }

}

export const getButtonsOptions = (openDialog: any, type: any): OptionsButton[] => {
  if (type == FILE_CONTENT) {
    return [
      {
        label: 'Nuevo Folder',
        icon: 'pi pi-plus',
        command: () => {
          openDialog(CREATE_FOLDER)
        },
        class: "bg-blue-700"
      },
      {
        label: 'Nuevo Archivo',
        icon: 'pi pi-plus',
        command: () => {
          openDialog(CREATE_FILE)
        },
        class: "bg-green-700"
      },
      {
        label: 'Nuevo Documento',
        icon: 'pi pi-plus',
        command: () => {
          openDialog(CREATE_ESPECIFIC_FILE)
        },
        class: "bg-green-600"
      }
    ]
  }
  return [
    {
      label: 'Nuevo Nivel',
      icon: 'pi pi-plus',
      command: () => {
        openDialog(CREATE_LEVEL)
      },
      class: "bg-gray-700"
    },
    {
      label: 'Nuevo Folder',
      icon: 'pi pi-plus',
      command: () => {
        openDialog(CREATE_FOLDER)
      },
      class: "bg-blue-700"
    }
  ];
}

export const getNameAndExtension = (name: string): NameAndExtension => {
  let idxDot = name.lastIndexOf(".");
  let extFile = name.substring(idxDot + 1, name.length).toLowerCase();
  let onlyName = name.substring(0, idxDot).toLowerCase();
  return ({
    name: onlyName,
    extension: extFile
  })
}