import React, {useEffect} from 'react';
import Image from 'next/image';
import useSWR from 'swr';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {Dropdown} from 'primereact/dropdown';
import {FileUpload} from 'primereact/fileupload';
import {Checkbox} from 'primereact/checkbox';
import {GetToken, genericFetcher} from 'api/RelengAPI/RelengAPI';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';
import {EnlaceHistory} from 'types/fileManager';
import { ProgressBar } from 'primereact/progressbar';
import axios from 'axios';

async function postFolder(newLevel:AddFileEspecific, addFolderParams:AddFolder){ 
  console.log("anadiendo datosl");
  let levelId: string|null = null;
  let parentId: string|null = null;
  let folderTemp: any = addFolderParams.history[addFolderParams.history.length-1];
  folderTemp.type==="level"?levelId=folderTemp.id:parentId=folderTemp.id;
  console.log("level", levelId);
  console.log("folder", parentId);
  const token = await GetToken();
  console.log("token", token);
  console.log("jlfjasdl", {
      description: newLevel.description,
      code_primary: newLevel.primaryCode,
      code_secondary: newLevel.secondaryCode,
      slug: newLevel.orden,
    });
  const settings = {
    method: 'PUT',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      description: newLevel.description,
      code_primary: newLevel.primaryCode,
      code_secondary: newLevel.secondaryCode,
      slug: newLevel.orden,
    })
  };
  console.log("setings", settings);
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

async function postFile(newFile:any, addFolderParams:AddFolder){ 
  const formData = new FormData();
  console.log("nnnnnnnnn",newFile);
  console.log(addFolderParams);
  formData.append("file",newFile.current.files[0]);
  formData.append("revision",newFile.revision.id);
  formData.append("file_id", addFolderParams.fileParams.id);
  const token = await GetToken();
  const settings = {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(formData)
  };
  console.log("settings", settings);
  console.log("nuevofiless", newFile);
  console.log("nuevofiless", addFolderParams);
  try{
    const levelsData = await axios.post(`${process.env.RELENG_API_HOST}historical/store`, formData, {
      headers: {'Authorization': `Bearer ${token}`}
    });
    const respuesta= await levelsData.data;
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
const revisiones = [
  { id: 1, code: 'A' },
  { id: 2, code: 'B' },
  { id: 3, code: 'C' }
];

const renderFooter = (newValues:any, newFile: any, addFolderParams: any, setDialogState: any, SetError: any) => {
  return (
    <div className="flex flex-row justify-end space-x-4">
      <button 
        onClick={async() => {
          if(!newValues.description){
              console.log("error 1");
            SetError('errorDescriptionFile');
            return ;
          }
          else if(newFile.current && newFile.current.state.files.length===0){
            SetError('errorFileFile');
            return ;
          }
          console.log("new values",newValues);
          setDialogState(true);
          newFile.current && await postFile({...newFile, revision: newValues.revision}, addFolderParams);
          await postFolder(newValues, addFolderParams);
          await addFolderParams.actualizar();
          setDialogState(false);
          addFolderParams.cambioEstado(false);
        }} 
        className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
      >
        Actualizar Documento
      </button>
      <button onClick={()=>{addFolderParams.cambioEstado(false)}} className="px-4 py-1 text-white bg-red-500 rounded-2xl">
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
  description: string;
  primaryCode: string;
  secondaryCode: string;
}

interface AddFileEspecific {
  name: string;
  description: string;
  primaryCode: string;
  secondaryCode: string;
  orden: number;
  file: any|null;
  revision?: number;
}
  let empty:NewFile = {
    description: "",
    primaryCode: "",
    secondaryCode: "",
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
  console.log("adddddddd", addFolderParams);
  const initialError: any = {
    errorNameFile: {
      message: "Ingrese el nombre del Folder",
      state: false
    },
    errorDescriptionFile: {
      message: "Ingrese la descripcion del Folder",
      state: false
    },
    errorPrimaryCodeFile: {
      message: "Ingrese el Codigo Betchel",
      state: false
    },
    errorSecondaryCodeFile: {
      message: "Ingrese el Codigo INCO",
      state: false
    },
    errorFileFile: {
      message: "Ingrese el Archivo",
      state: false
    },
  };
  
  const [numberHistorical, setNumberHistorical] = React.useState<any>(0);

  const singleElement = async ()=>{
    const element = await genericFetcher(`${process.env.RELENG_API_HOST}fileEspecific/${addFolderParams.fileParams.id}`)

    console.log("elments", element.data[0]);
    let maximo:any = 1;
    element.data[0].historicals.map((element:any)=>{
      if(element.revision>maximo){
        maximo = element.revision
      }
    });
    setNumberHistorical(maximo);
  };

  useEffect(()=>{
     singleElement(); 
  },[addFolderParams.fileParams.name]);

  const [errors, setErrors] = React.useState<any>(initialError);

  const refUploadFile = React.useRef<any|null>(null);

  const [newValues, setNewValues] = React.useState<AddFileEspecific>({
    name: '',
    description: '',
    primaryCode: '',
    secondaryCode: '',
    orden: 0,
    revision: 1,
    file: refUploadFile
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
  const SetError = (name: string) => {
    console.log('error',name);
    setErrors({
      ...errors,
      [name]:{
        message: errors[name].message,
        state: true
      }
    });
    console.log("errorsssss", errors);
  }
  useEffect(()=>{
    console.log("refresh");
    console.log("params", addFolderParams);
    setErrors(initialError);
    setNewValues({
      name: addFolderParams.fileParams.name,
      description: addFolderParams.fileParams.description,
      primaryCode: addFolderParams.fileParams.code_primary,
      secondaryCode: addFolderParams.fileParams.code_secondary,
      orden: addFolderParams.fileParams.slug,
      file: refUploadFile
    });
  },[addFolderParams.estado]);


  return (
    <>
      <DialogLoading
        dialogState={dialogState}
      />
      
      <Dialog
        draggable={false} 
        header="Actualizar" 
        visible={addFolderParams.estado} 
        onHide={() => addFolderParams.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '40vw'}} 
        footer={renderFooter(newValues, refUploadFile, addFolderParams, setDialogState, SetError)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-col w-full space-y-1">
            <div className="flex flex-row justify-between space-x-4">
              <p>
                Nombre del Archivo:
              </p>
              <input 
                type="text" 
                placeholder="" 
                value={newValues.description}
                onChange={(event)=>handleChange(event,'description')}
                className="px-2 border-2 rounded-lg" 
              />
            </div>
            {errors['errorDescriptionFile'].state &&<span className="text-xs text-right text-red-500">* {errors['errorDescriptionFile'].message}</span>}
          </div>
          <div className="flex flex-col w-full space-y-1">
            <div className="flex flex-row justify-between space-x-4">
              <p>
                Codigo Betchel:
              </p>
              <input 
                type="text" 
                placeholder="" 
                value={newValues.primaryCode}
                onChange={(event)=>handleChange(event,'primaryCode')}
                className="px-2 border-2 rounded-lg" 
              />
            </div>
            {errors['errorPrimaryCodeFile'].state &&<span className="text-xs text-right text-red-500">* {errors['errorPrimaryCodeFile'].message}</span>}
          </div>
          <div className="flex flex-col w-full space-y-1">
            <div className="flex flex-row justify-between space-x-4">
              <p>
                Codigo INCO:
              </p>
              <input 
                type="text" 
                placeholder="" 
                value={newValues.secondaryCode}
                onChange={(event)=>handleChange(event,'secondaryCode')}
                className="px-2 border-2 rounded-lg" 
              />
            </div>
            {errors['errorSecondaryCodeFile'].state &&<span className="text-xs text-right text-red-500">* {errors['errorSecondaryCodeFile'].message}</span>}
          </div>
          <div className="flex flex-row justify-between space-x-4">
            <p>
              Orden:
            </p>
            <input 
              type="number" 
              min="0"
              placeholder="9" 
              value={newValues.orden}
              onChange={(event)=>handleChange(event,"orden")}
              className="px-2 border-2 rounded-lg" 
            />
          </div>
          <div className="flex flex-row items-center space-x-4">
            <Checkbox inputId="binary" checked={checked} onChange={e => setChecked(e.checked)} />
            <label htmlFor="binary">Actualizar Archivo</label>
          </div>
          {
          checked && <div className="card">
            <Dropdown value={newValues.revision!} options={revisiones.slice(numberHistorical-1,numberHistorical===3?numberHistorical:numberHistorical+1)} onChange={(event)=>handleChange(event,"revision")} optionLabel="code" placeholder="Revision" />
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
              itemTemplate={null}
              headerTemplate={null}
              onSelect={(e)=>selectFile(e, refUploadFile)}
              //uploadHandler={(e)=>uploadFile(e, addFileParams)}
              ref={refUploadFile}
            />
            {errors['errorFileFile'].state &&<span className="text-xs text-right text-red-500">* {errors['errorFileFile'].message}</span>}
          </div>
          }
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddFolder;
