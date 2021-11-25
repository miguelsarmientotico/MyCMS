import React from 'react';
import Image from 'next/image';
import useSWR from 'swr';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {EnlaceHistory} from 'types/fileManager';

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
    const levelsData = await fetch("https://relengapiv1-test.relengcorp.com/api/createFiles", settings);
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

const renderFooter = (newFolder:any, addFolderParams: any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button 
        onClick={() => {
          postFolder(newFolder, addFolderParams);
        }} 
        className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
      >
        Agregar Folder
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

const DialogAddFolder = (addFolderParams: AddFolder) => {

  console.log(addFolderParams.history);
  const [newFolder, setNewFolder] = React.useState<string>("");
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewFolder(inputLevel);
  }
  const [dialogIcons, setDialogIcons] = React.useState<boolean>(false)

  const { data, error, mutate, isValidating } = useSWR(["https://relengapiv1-test.relengcorp.com/api/icons"], fetcher);
  const isRefreshing = isValidating && (typeof data !== 'undefined');
  const issues:ResponseIcon|null = data ? data : null; 
  return (
    <>
      
      <Dialog 
        header="Selecciona un Icono" 
        visible={dialogIcons} 
        onHide={() => setDialogIcons(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '50vw'}} 
        //footer={renderFooter(newFolder, addFolderParams)}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-row space-x-4">
            {data}
            {
              !data?<p>Loading...</p>:null
            }
            <>
              </>
            {
              data?data.data.map((icon:Icon)=>{
              <div className="relative w-32 h-32">
                <div className="absolute w-full h-full bg-black">
                  <Image
                    alt="Mountains"
                    src={icon.url}
                    layout="fill"
                    objectFit="contain"
                  />
                </div>
                </div>
            })
            :
              null
            }
          </div>
        </div>
      </Dialog>
      <Dialog 
        header="Actualizar" 
        visible={addFolderParams.estado} 
        onHide={() => addFolderParams.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '50vw'}} 
        footer={renderFooter(newFolder, addFolderParams)}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-row space-x-4">
            <p>
              Nombre de Folder:
            </p>
            <input 
              type="text" 
              placeholder="" 
              onChange={(event)=>inputHandler(event)}
              value={addFolderParams.fileParams.name}
              className="px-2 border-2 rounded-lg" 
            />
          </div>
          <div className="flex flex-row space-x-4">
            <p>
              Icono:
            </p>
            <div className="relative w-32 h-32">
              <div className="absolute w-full h-full bg-black">
                <Image
                  alt="Mountains"
                  src={addFolderParams.fileParams.icon_url}
                  layout="fill"
                  objectFit="contain"
                />
              </div>
            </div>
            <button 
              className="h-10 p-1 text-white bg-gray-400 rounded-xl"
              onClick={()=>setDialogIcons(true)}
            >
              Cambiar Icono
            </button>
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddFolder;
