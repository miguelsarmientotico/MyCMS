import React from 'react';
import Image from 'next/image';
import useSWR from 'swr';
import { Level } from 'types/fileManager'
import { File } from 'types/fileManager'
import { Dialog } from 'primereact/dialog';
import { GetToken } from 'api/RelengAPI/RelengAPI';
import { DialogLoading } from 'components/elements/dialogs/DialogLoading';
import { EnlaceHistory } from 'types/fileManager';

async function postFolder(newLevel: NewLevel, addFolderParams: AddFolder) {
  let levelId: string | null = null;
  let parentId: string | null = null;
  let folderTemp: any = addFolderParams.history[addFolderParams.history.length - 1];
  folderTemp.type === "level" ? levelId = folderTemp.id : parentId = folderTemp.id;
  console.log("level", levelId);
  console.log("folder", parentId);
  const token = await GetToken();
  console.log("token", token);
  const settings = {
    method: 'PUT',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name: newLevel.name,
      parent_id: addFolderParams.levelParams.parent_id,
      tag: addFolderParams.levelParams.name
    })
  };
  try {
    const levelsData = await fetch(`${process.env.RELENG_API_HOST}updateLevel/${addFolderParams.levelParams.id}`, settings);
    const respuesta = await levelsData.json();
    console.log(levelsData);
    console.log(respuesta);
    return {
      props: {
        data: respuesta.data,
      },
    };
  }
  catch (error) {
    console.log("error");
  }
}

interface AddFolder {
  levelParams: any;
  fileParams: any;
  estado: boolean;
  cambioEstado: any;
  history: any;
  updateHistory: any;
  actualizar: any
}
interface Icon {
  id: number
  name: string,
  url: string,
  tag: null | string,
}
interface ResponseIcon {
  status: string;
  message: string;
  data: Icon[]
}

const renderFooter = (newValues: any, addFolderParams: any, setDialogState: any, SetError: any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button
        onClick={async () => {
          if (!newValues.name) {
            SetError('errorNameLevel');
            return;
          }
          setDialogState(true);
          await postFolder(newValues, addFolderParams);
          await addFolderParams.actualizar();
          setDialogState(false);
          addFolderParams.cambioEstado(false);
        }}
        className="px-4 py-1 text-white rounded-lg bg-pantone-325"
      >
        Actualizar
      </button>
      <button
        onClick={() => {
          addFolderParams.cambioEstado(false)
        }}
        className="px-4 py-1 text-white rounded-lg bg-pantone-1725"
      >
        Cerrar
      </button>
    </div>
  );
}

export async function fetcher(url: string): Promise<ResponseIcon> {
  const token = await GetToken();
  const settings = {
    method: "GET",
    headers: {
      Authorization: "Bearer " + token,
    },
  };
  try {
    const levelsData = await fetch(url, settings);
    const respuesta = await levelsData.json();
    let icons: Icon[] = respuesta.data
    const response: ResponseIcon = {
      status: respuesta.status,
      message: respuesta.message,
      data: icons,
    }
    console.log("response", response);
    return response;
  }
  catch (error) {
    return {
      status: "error",
      message: "error",
      data: [],
    }
  }
}

interface NewLevel {
  name: string;
  parent_id: string;
  tag: string;
}
let empty: NewLevel = {
  name: "",
  parent_id: "",
  tag: "",
};
const DialogAddFolder = (addFolderParams: AddFolder) => {

  const initialError: any = {
    errorNameLevel: {
      message: "Ingrese el nuevo Nivel",
      state: false
    }
  };

  const [error, setError] = React.useState<any>(initialError);

  const [newValues, setNewValues] = React.useState<NewLevel>({
    ...empty,
    name: addFolderParams.levelParams.name
  });
  const handleChange = (event: any, name: string) => {
    try {
      setNewValues({
        ...newValues,
        [name]: event.target.value
      })
    }
    catch (e) {
      console.log("no se encontro el tipoo de dato");
    }
  }
  console.log(addFolderParams.history);
  const [newFolder, setNewFolder] = React.useState<string>("");
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewFolder(inputLevel);
  }

  const [dialogState, setDialogState] = React.useState<boolean>(false);

  const SetError = (name: string) => {
    setError({
      ...error,
      [name]: {
        message: error[name].message,
        state: true
      }
    });
  }
  return (
    <>
      <DialogLoading
        dialogState={dialogState}
      />

      <Dialog
        draggable={false}
        header="Actualizar Nivel"
        visible={addFolderParams.estado}
        onHide={() => addFolderParams.cambioEstado(false)}
        breakpoints={{ '960px': '75vw' }}
        style={{ width: '40vw' }}
        footer={renderFooter(newValues, addFolderParams, setDialogState, SetError)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-col w-full space-y-1">
            <div className="flex flex-row justify-between space-x-4">
              <p>
                Nombre de Level:
              </p>
              <input
                type="text"
                placeholder=""
                value={newValues.name}
                onChange={(event) => handleChange(event, 'name')}
                className="px-2 border-2 rounded-lg flex-1"
              />
            </div>
            {error['errorNameLevel'].state && <span className="text-xs text-right text-red-500">* {error['errorNameLevel'].message}</span>}
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddFolder;
