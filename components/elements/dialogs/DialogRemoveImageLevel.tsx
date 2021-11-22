import React from 'react';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {ImageLevel} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {EnlaceHistory} from 'types/fileManager';

async function deleteFolder(addFolderParams:AddFolder){ 
  let levelId: string|null = null;
  let parentId: string|null = null;
  let folderTemp: any = addFolderParams.history[addFolderParams.history.length-1];
  folderTemp.type==="level"?levelId=folderTemp.id:parentId=folderTemp.id;
  console.log("level", levelId);
  console.log("folder", parentId);
  const token = await GetToken();
  console.log("token", token);
  const settings = {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  try{
    const url = addFolderParams.fileParams.documentType === 1 ?"https://relengapiv1.relengcorp.com/api/deleteFile/":"https://relengapiv1.relengcorp.com/api/deleteFileStorage/";
    const levelsData = await fetch(`${url}${addFolderParams.fileParams.id}`, settings);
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


const renderFooter = (addFolderParams: any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button 
        onClick={() => {
          deleteFolder(addFolderParams);
        }} 
        className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
      >
        Eliminar
      </button>
      <button onClick={()=>{}} className="px-4 py-1 text-white bg-red-500 rounded-2xl">
        Cerrar
      </button>
    </div>
  );
}

const DialogRemoveImageLevel = (addFolderParams: AddFolder) => {

  return (
    <Dialog 
      header="Agregar Folder" 
      visible={addFolderParams.estado} 
      onHide={() => addFolderParams.cambioEstado(false)} 
      breakpoints={{'960px': '75vw'}} 
      style={{width: '50vw'}} 
      footer={renderFooter(addFolderParams)}
    >
      <div className="flex flex-col w-full space-y-8">
        <div className="flex flex-row space-x-4">
          <p>
            Esta seguro que desea eliminar el Archivo?
          </p>
        </div>
      </div>
    </Dialog>
  );
}
export default DialogRemoveImageLevel;
