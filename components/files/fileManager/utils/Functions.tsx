import { getFilesById } from "api/FetchData/rest/FilesFetch";
import { getLevelById, getMainLevelData } from "api/FetchData/rest/LevelsFetch";
import { hasPermissionRole, redirectError403 } from "api/Utils/UtilPermissions";
import { CREATE_ESPECIFIC_FILE, CREATE_FILE, CREATE_FOLDER, CREATE_LEVEL, FILE_CONTENT, LEVEL_CONTENT } from "types/Constantes";

interface Authentication {
  pathname: string,
  session: any,
}
export const getInformationLevelFile = async (id: any, type: any, auth: Authentication) => {
  if (hasPermissionRole(auth.pathname, auth.session.rol)) {
    let data = null;
    let payload = null;
    let request = null;
    if (type == FILE_CONTENT && id) {
      request = await getFilesById(id, auth.session.accessToken);
      payload = await request.data;
      data = payload.data[0]

    } else if (type == LEVEL_CONTENT && id) {
      request = await getLevelById(id, auth.session.accessToken);
      payload = await request.data;
      data = payload.data[0];
    } else {
      request = await getMainLevelData(auth.session.accessToken);
      payload = await request.data;
      data = payload.data[0];
    }
    return {
      props: { session: auth.session, data }
    }
  } else {
    return redirectError403();
  }

}

export const getButtonsOptions = (openDialog: any, type: any) => {
  let items = [
    {
      label: 'Nuevo Nivel',
      icon: 'pi pi-plus',
      command: () => {
        openDialog(CREATE_LEVEL)
      },
    },
    {
      label: 'Nuevo Folder',
      icon: 'pi pi-plus',
      command: () => {
        openDialog(CREATE_FOLDER)
      },
    }
  ];
  if (type == LEVEL_CONTENT)
    return items;
  else if (type == FILE_CONTENT)
    return [...items,
    {
      label: 'Nuevo Archivo',
      icon: 'pi pi-plus',
      command: () => {
        openDialog(CREATE_FILE)
      },
    },
    {
      label: 'Nuevo Documento',
      icon: 'pi pi-plus',
      command: () => {
        openDialog(CREATE_ESPECIFIC_FILE)
      },
    }]
  else return null;
}