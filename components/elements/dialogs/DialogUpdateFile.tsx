import React from 'react';
import Image from 'next/image';
import useSWR from 'swr';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {FileUpload} from 'primereact/fileupload';
import {Checkbox} from 'primereact/checkbox';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';
import {EnlaceHistory} from 'types/fileManager';
import { ProgressBar } from 'primereact/progressbar';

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

const cancelOptions = {label: ' ', icon: ' ', className: 'invisible '};
const uploadOptions = {label: ' ', icon: ' ', className: 'invisible '};

async function selectFile({files}:any, element:any){
  let sizeFiles = element.current.files;
  sizeFiles.length>1?sizeFiles.shift():null;
  console.log("size conpleted",sizeFiles)
  console.log(element.current.files);


}
const DialogAddFolder = (addFolderParams: AddFolder) => {


  const refUploadFile = React.useRef<any|null>(null);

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
  const [checked, setChecked] = React.useState<boolean>(false);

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
        style={{width: '40vw'}} 
        footer={renderFooter(newValues, addFolderParams, setDialogState)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-row justify-between space-x-4">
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
          <div className="flex flex-row justify-between space-x-4">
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
          <div className="flex flex-row justify-between space-x-4">
            <p>
              Codigo Secundario:
            </p>
            <input 
              type="text" 
              placeholder="" 
              value={newValues.code_secondary}
              onChange={(event)=>handleChange(event,'code_secondary')}
              className="px-2 border-2 rounded-lg" 
            />
          </div>
          <div className="flex flex-row items-center space-x-4">
            <Checkbox inputId="binary" checked={checked} onChange={e => setChecked(e.checked)} />
            <label htmlFor="binary">Actualizar Archivo</label>
          </div>
          {
          checked && <div className="card">
            <FileUpload 
              name="files[]" 
              url="https://primefaces.org/primereact/showcase/upload.php" 
              mode="advanced"
              multiple 
              //onUpload={onUpload} 
              chooseOptions={{style:{backgroundColor:"#4d4d4d", borderColor:"#4d4d4d"}}}
              cancelOptions={cancelOptions}
              uploadOptions={uploadOptions}
              chooseLabel="Anadir"
              uploadLabel="Subir"
              cancelLabel="Cancelar"
              previewWidth={100}
              customUpload={true}
              emptyTemplate={
                <p className="p-m-0">Arrastre y suelte archivos aquí para subir.</p>
              }
              progressBarTemplate={
                <ProgressBar mode="indeterminate" style={{ height: '6px' }}></ProgressBar>
              }
              itemTemplate={null}
              headerTemplate={null}
              onSelect={(e)=>selectFile(e, refUploadFile)}
              //uploadHandler={(e)=>uploadFile(e, addFileParams)}
              ref={refUploadFile}
            />
          </div>
          }
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddFolder;
