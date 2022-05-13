import React from 'react';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {ImageLevel} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {EnlaceHistory} from 'types/fileManager';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';

async function deleteFolder(addFolderParams:AddFolder){ 
  let imageLevel:ImageLevel = addFolderParams.imageParams;
  let levelId: string|null = null;
  let parentId: string|null = null;
  let folderTemp: any = addFolderParams.history[addFolderParams.history.length-1];
  folderTemp.type==="level"?levelId=folderTemp.id:parentId=folderTemp.id;
  console.log("level", levelId);
  console.log("folder", parentId);
  const token = await GetToken();
  console.log("token", token);
  const images = {
      images: [
        {
           id:imageLevel.id,
           format:imageLevel.format,
           url:imageLevel.url,
           name:imageLevel.name,
           level_id:imageLevel.level_id,
           status:false
        }
      ]
  }
  console.log("images",JSON.stringify(images))
  const settings = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(images)
  };
  try{
    const levelsData = await fetch(`${process.env.RELENG_API_HOST}updateImages`, settings);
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
  fileParams: File;
  imageParams: ImageLevel;
  estado: boolean;
  cambioEstado: any;
  history: any;
  updateHistory: any;
  actualizar: any
}


const renderFooter = (addFolderParams: any, setDialogState:any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button 
        onClick={async() => {
          setDialogState(true);
          await deleteFolder(addFolderParams);
          await addFolderParams.actualizar();
          setDialogState(false);
          addFolderParams.cambioEstado(false);
        }} 
        className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
      >
        Eliminar
      </button>
      <button onClick={()=>{
         addFolderParams.cambioEstado(false);
      }} className="px-4 py-1 text-white bg-red-500 rounded-2xl">
        Cerrar
      </button>
    </div>
  );
}

const DialogRemoveImageLevel = (addFolderParams: AddFolder) => {
  const [dialogState, setDialogState] = React.useState<boolean>(false);
  return (
    <>
      <DialogLoading
        dialogState={dialogState}
      />
      <Dialog 
        header="Eliminar Imagen"
        draggable={false} 
        visible={addFolderParams.estado} 
        onHide={() => addFolderParams.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '50vw'}} 
        footer={renderFooter(addFolderParams, setDialogState)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-row space-x-4">
            <p>
              Esta seguro que desea eliminar el Archivo?
            </p>
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogRemoveImageLevel;
