import React from 'react';
import Image from 'next/image';
import useSWR from 'swr';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';
import {EnlaceHistory} from 'types/fileManager';

async function postFolder(newLevel:NewFile, addFolderParams:AddFolder){ 
  let levelId: string|null = null;
  let parentId: string|null = null;
  let folderTemp: any = addFolderParams.history[addFolderParams.history.length-1];
  folderTemp.type==="level"?levelId=folderTemp.id:parentId=folderTemp.id;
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
    body: JSON.stringify(newLevel)
  };
  console.log("settings", settings);
  try{
    const levelsData = await fetch(`${process.env.RELENG_API_HOST}updateFileStore/${addFolderParams.fileParams.id}`, settings);
    console.log("actualizacion file",levelsData);
    const respuesta= await levelsData.json();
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
interface Icon{
  id: number
  name: string,
  url: string,
  tag: null|string,
}
interface ResponseIcon{
  status: string;
  message: string;
  data: Icon[]
}

const renderFooter = (newValues:any, addFolderParams: any, setDialogState: any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button 
        onClick={async() => {
          setDialogState(true);
          await postFolder(newValues, addFolderParams);
          await addFolderParams.actualizar();
          setDialogState(false);
          addFolderParams.cambioEstado(false);
        }} 
        className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
      >
        Actualizar Documento
      </button>
      <button onClick={()=>{}} className="px-4 py-1 text-white bg-red-500 rounded-2xl">
        Cerrar
      </button>
    </div>
  );
}

export async function fetcher(url:string):Promise<ResponseIcon>{
  const token = await GetToken();
  const settings = {
    method: "GET",
    headers: {
      Authorization: "Bearer "+token,
    },
  };
  try{
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    let icons:Icon[] = respuesta.data
    const response:ResponseIcon = {
      status: respuesta.status,
      message: respuesta.message,
      data: icons,
    }
    console.log("response",response);
    return response;
  }
  catch(error){
    return {
      status: "error",
      message: "error",
      data: [],
    }
  }
}

interface NewFile{
  code_primary: string;
  code_secondary: string;
  tag: string;
}
  let empty:NewFile = {
    code_primary: "",
    code_secondary: "",
    tag: "",
  };
const DialogAddFolder = (addFolderParams: AddFolder) => {

  const [newValues, setNewValues] = React.useState<NewFile>({
    ...empty,
    code_primary: addFolderParams.fileParams.code_primary,
    code_secondary: addFolderParams.fileParams.code_secondary,
    tag: addFolderParams.fileParams.tag,
  });
  const handleChange = (event:any, name:string) => {
    try{
      setNewValues({
        ...newValues,
        [name]: event.target.value
      })
    }
    catch (e){
      console.log("no se encontro el tipoo de dato");
    }
  }
  console.log(addFolderParams.history);

  const [dialogState, setDialogState] =React.useState<boolean>(false); 
  return (
    <>
      <DialogLoading
        dialogState={dialogState}
      />
      
      <Dialog 
        header="Actualizar" 
        visible={addFolderParams.estado} 
        onHide={() => addFolderParams.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '50vw'}} 
        footer={renderFooter(newValues, addFolderParams, setDialogState)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-row space-x-4">
            <p>
              Nombre del Archivo:
            </p>
            <input 
              type="text" 
              placeholder="" 
              value={newValues.tag}
              onChange={(event)=>handleChange(event,'name')}
              className="px-2 border-2 rounded-lg" 
            />
          </div>
          <div className="flex flex-row space-x-4">
            <p>
              Codigo Primario:
            </p>
            <input 
              type="text" 
              placeholder="" 
              value={newValues.code_primary}
              onChange={(event)=>handleChange(event,'code_primary')}
              className="px-2 border-2 rounded-lg" 
            />
          </div>
          <div className="flex flex-row space-x-4">
            <p>
              CodigoSecundario:
            </p>
            <input 
              type="text" 
              placeholder="" 
              value={newValues.code_secondary}
              onChange={(event)=>handleChange(event,'code_secondary')}
              className="px-2 border-2 rounded-lg" 
            />
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddFolder;
