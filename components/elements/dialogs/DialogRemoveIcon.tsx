import React from 'react';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {ImageLevel} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {Icon} from 'types/fileManager';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';

async function deleteFolder(addFolderParams:AddFolder){ 
  const token = await GetToken();
  const settings = {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  };
  try{
    const levelsData = await fetch(`${process.env.RELENG_API_HOST}deleteIconStorage/${addFolderParams.icon?.id}`, settings);
    const respuesta= await levelsData.json();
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
  icon: Icon|null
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
      <button onClick={()=>{addFolderParams.cambioEstado(false)}} className="px-4 py-1 text-white bg-red-500 rounded-2xl">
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
        header="Eliminar Icono"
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
