import React from 'react';
import {Level} from 'types/fileManager'
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';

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
    const levelsData = await fetch(`${process.env.RELENG_API_HOST}deleteLevel/${addFolderParams.levelParams.id}`, settings);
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
  levelParams: any;
  fileParams: any;
  estado: boolean;
  cambioEstado: any;
  history: any;
  updateHistory: any;
  actualizar: any
}


const renderFooter = (addFolderParams: any, setDialogState: any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button 
        onClick={async() => {

          setDialogState(true);
          await deleteFolder(addFolderParams);
          await addFolderParams.actualizar(true);
          setDialogState(false);
          addFolderParams.cambioEstado(false);
        }} 
        className="px-3 py-1 text-white rounded-lg bg-pantone-325"
      >
        Eliminar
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

const DialogRemoveLevel = (addFolderParams: AddFolder) => {
  const [dialogState, setDialogState]= React.useState<boolean>(false);
  return (
    <>
      <DialogLoading
        dialogState={dialogState}
      />
      <Dialog 
        header="Eliminar Nivel"
        draggable={false} 
        visible={addFolderParams.estado} 
        onHide={() => addFolderParams.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '40vw'}} 
        footer={renderFooter( addFolderParams, setDialogState)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-row justify-center space-x-4">
            <p>
              ¿Esta seguro que desea eliminar el Nivel <span className="font-semibold">"{addFolderParams.levelParams.name}"</span>?
            </p>
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogRemoveLevel;
