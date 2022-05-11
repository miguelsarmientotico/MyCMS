import React from 'react';
import { Level } from 'types/fileManager'
import { Dialog } from 'primereact/dialog';
import { GetToken } from 'api/RelengAPI/RelengAPI';
import { DialogLoading } from 'components/elements/dialogs/DialogLoading'
import { Dropdown } from 'primereact/dropdown';

async function postFolder(newFolder: FolderCreate, addFolderParams: AddFolder) {
  let levelId: string | null = null;
  let parentId: string | null = null;
  let folderTemp: any = addFolderParams.history[addFolderParams.history.length - 1];
  folderTemp.type === "level" ? levelId = folderTemp.id : parentId = folderTemp.id;
  console.log("level", levelId);
  console.log("folder", parentId);
  const token = await GetToken();
  console.log("token", token);
  const settings = {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name: newFolder.name,
      slug: newFolder.orden.toString(),
      level_id: levelId,
      documentType: newFolder.documentType,
      parent_id: parentId,
    })
  };
  console.log("settingsdafa", settings);
  try {
    const levelsData = await fetch(`${process.env.RELENG_API_HOST}createFiles`, settings);
    const respuesta = await levelsData.json();
    console.log(levelsData);
    console.log('respuesta', respuesta);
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
  levelParams: Level;
  fileParams: any;
  estado: boolean;
  cambioEstado: any;
  history: any;
  updateHistory: any;
  actualizar: any
}


const renderFooter = (newFolder: any, addFolderParams: any, setDialogState: any, SetError: any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button
        onClick={async () => {
          if (!newFolder.name) {
            SetError('errorNameFolder');
            return;
          }
          setDialogState(true);
          const response = await postFolder(newFolder, addFolderParams);
          console.log("response", response);
          await addFolderParams.actualizar();
          setDialogState(false);
          addFolderParams.cambioEstado(false);
        }}
        className="px-4 py-1 text-white rounded-lg bg-pantone-325"
      >
        Crear
      </button>
      <button
        onClick={() => {
          addFolderParams.cambioEstado(false);
        }}
        className="px-4 py-1 text-white rounded-lg bg-pantone-1725"
      >
        Cerrar
      </button>
    </div>
  );
}

interface FolderCreate {
  name: string;
  orden: number;
  documentType: number;
}

const tipos = [
  { name: 'Folder Simple', code: 1 },
  { name: 'Folder Icono', code: 0 },
];

const DialogAddFolder = (addFolderParams: AddFolder) => {

  const initialError: any = {
    errorNameFolder: {
      message: "Ingrese el nuevo Folder",
      state: false
    },
  };
  const [error, setError] = React.useState<any>(initialError);
  const [newFolder, setNewFolder] = React.useState<FolderCreate>({
    name: "",
    orden: 0,
    documentType: 1
  });
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>, name: string) => {
    let inputLevel = event.target.value;
    if (name === 'orden' && inputLevel === "") {
      inputLevel = '0';
    }
    setNewFolder({
      ...newFolder,
      [name]: inputLevel
    });
  }
  const [dialogState, setDialogState] = React.useState<boolean>(false);
  const handleChangeDocumentType = (event: number, name: string) => {
    try {
      console.log(name);
      setNewFolder({
        ...newFolder,
        documentType: event
      })
    }
    catch (e) {
      console.log("no se encontro el tipoo de dato");
    }
  }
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
        header="Nuevo Folder"
        draggable={false}
        visible={addFolderParams.estado}
        onHide={() => addFolderParams.cambioEstado(false)}
        breakpoints={{ '960px': '75vw' }}
        style={{ width: '40vw' }}
        footer={renderFooter(newFolder, addFolderParams, setDialogState, SetError)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-col w-full space-y-1">
            <div className="flex flex-row justify-between space-x-4">
              <p>
                Nombre del Folder:
              </p>
              <input
                type="text"
                placeholder=""
                value={newFolder.name}
                onChange={(event) => inputHandler(event, "name")}
                className="px-2 border-2 rounded-lg"
              />
            </div>
            {error['errorNameFolder'].state && <span className="text-xs text-right text-red-500">* {error['errorNameFolder'].message}</span>}
          </div>
          <div className="flex flex-row justify-between space-x-4">
            <p>
              Orden:
            </p>
            <input
              type="number"
              min="0"
              value={newFolder.orden}
              placeholder="0"
              onChange={(event) => inputHandler(event, "orden")}
              className="px-2 border-2 rounded-lg"
            />
          </div>
          <div className="flex flex-row justify-between space-x-4">
            <p>
              Tipo de Documento:
            </p>
            <Dropdown
              value={tipos.find((value) => value.code.toString() === newFolder.documentType.toString())}
              options={tipos}
              onChange={(event) => {
                handleChangeDocumentType(parseInt(event.target.value.code.toString()), 'documentType');
              }}
              optionLabel="name" placeholder="Select a City"
            />
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddFolder;
