import React from 'react';
import {Level} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading'

async function postFolder(name:string, addFolderParams:AddFolder){ 
  let levelId: string|null = null;
  let parentId: string|null = null;
  let folderTemp: any = addFolderParams.history[addFolderParams.history.length-1];
  folderTemp.type==="level"?levelId=folderTemp.id:parentId=folderTemp.id;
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
      name:name, 
      level_id: levelId,
      documentType: 1,
      parent_id: parentId,
    })
  };
  try{
    const levelsData = await fetch(`${process.env.RELENG_API_HOST}createFiles`, settings);
    const respuesta= await levelsData.json();
    console.log(levelsData);
    console.log(respuesta);
    return {
      props:{
        data: respuesta.data,
      },
    };
  }
  catch(error){
    console.log("error");
  }
}

interface AddFolder{
  levelParams: Level;
  fileParams: any;
  estado: boolean;
  cambioEstado: any;
  history: any;
  updateHistory: any;
  actualizar: any
}


const renderFooter = (newFolder:any, addFolderParams: any, setDialogState: any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button 
        onClick={async () => {
          setDialogState(true);
          const response = await postFolder(newFolder, addFolderParams);
          console.log("response",response);
          await addFolderParams.actualizar();
          setDialogState(false);
          addFolderParams.cambioEstado(false);
        }} 
        className="px-4 py-1 text-white rounded-lg bg-pantone-325"
      >
        Crear
      </button>
      <button 
        onClick={()=>{
          addFolderParams.cambioEstado(false);
        }} 
        className="px-4 py-1 text-white rounded-lg bg-pantone-1725"
      >
        Cerrar
      </button>
    </div>
  );
}

const DialogAddFolder = (addFolderParams: AddFolder) => {

  console.log(addFolderParams.history);
  const [newFolder, setNewFolder] = React.useState<string>("");
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewFolder(inputLevel);
  }
  const [dialogState, setDialogState] = React.useState<boolean>(false);
  return (
    <>
      <DialogLoading
        dialogState={dialogState}
      />
      <Dialog 
        header="Nuevo Folder" 
        visible={addFolderParams.estado} 
        onHide={() => addFolderParams.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '40vw'}} 
        footer={renderFooter(newFolder, addFolderParams, setDialogState)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-row justify-between space-x-4">
            <p>
              Nombre del Folder:
            </p>
            <input 
              type="text" 
              placeholder="" 
              onChange={(event)=>inputHandler(event)}
              className="px-2 border-2 rounded-lg" 
            />
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddFolder;
