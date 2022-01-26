import React, { useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import { FileUpload } from 'primereact/fileupload';
import { ProgressBar } from 'primereact/progressbar';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Tooltip } from 'primereact/tooltip';
import { Tag } from 'primereact/tag';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {EnlaceHistory} from 'types/fileManager';
import axios from 'axios';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';
import Resumable from 'resumablejs';

interface AddFile{
  levelParams: Level;
  fileParams: File;
  estado: boolean;
  cambioEstado: any;
  history: any;
  updateHistory: any;
  actualizar: any
}

interface AddFileEspecific {
  name: string;
  description: string;
  primaryCode: string;
  secondaryCode: string;
  file: any|null;
}

const audio:string = "audio/basic,audio/aiff,audio/mpeg,application/ogg,audio/midi,audio/wave";
const video:string = "video/mp4,video/avi,video/webm";
const document:string = "application/pdf";
const compress:string = "application/x-gzip,application/zip,application/x-rar-compressed";
const image:string = "image/png,image/x-icon,image/bmp,image/gif,image/webp,image/jpeg";

const IdTypeDocument = (typefile:string):number => {
  if(document.includes(typefile))
    return 2;
  if(video.includes(typefile))
    return 3;
  if(audio.includes(typefile))
    return 0;
  if(compress.includes(typefile))
    return 0;
  if(image.includes(typefile))
    return 5;
  return 0;
}

async function postFile(fileParams:AddFile, fileParamsEspecific: AddFileEspecific, setLoading: any){ 
  const formData = new FormData();
  console.log("file",fileParams)
  console.log("file especific",fileParamsEspecific)
  const file = fileParamsEspecific.file.current.files[0];
  //const documentType:number = 1;
  const documentType:number = IdTypeDocument(file.type);
  //console.log("tipo de documento: "+files[0].type);
  //console.log("documentType", documentType);
  //formData.append("tag", fileParamsEspecific.name);
  formData.append("description", fileParamsEspecific.description);
  formData.append("code_primary", fileParamsEspecific.primaryCode);
  formData.append("code_secondary", fileParamsEspecific.secondaryCode);
  console.log(fileParamsEspecific.file.current.files[0])
  formData.append("file", fileParamsEspecific.file.current.files[0]);
  //console.log("file", files[0]);
  formData.append("parent_id", fileParams.history[fileParams.history.length-1].id);
  //console.log("parent_id", fileParams.history[fileParams.history.length-1].id);
  formData.append("documentType", `${documentType}`);
  //console.log("documentType", `${documentType}`);
  formData.append("level_id", '');
  //console.log("formData", formData);
  const token = await GetToken();
  if(documentType.toString()!=='3'){
  try{
    //const levelsData = await fetch(process.env.RELENG_API_HOST+"createFilesStorage", settings);
    const levelsData = await axios.post(`${process.env.RELENG_API_HOST}createFilesStorage`, formData, {
      headers: {'Authorization': `Bearer ${token}`},
      //onUploadProgress: function(progressEvent:any) {
        //let percentCompleted = Math.round((progressEvent.loaded * 100)/progressEvent.total);
     //   setProgressLoadFile(percentCompleted);
        //console.log(progressEvent.loaded);
      //}
    })
    const respuesta= await levelsData.data
    console.log("respuesta");
    console.log(respuesta);
    return {
      props:{
        data: respuesta.data,
      },
    };
  }
  catch(error){
    console.log("error", error);
  }
  }
  else {
    console.log('uso de la aplicacion resumable')
    let resumable = new Resumable({
      target: `${process.env.RELENG_API_HOST}createFilesStorage`,
      query:{
        _token:'{{ csrf_token() }}',
        parent_id: fileParams.history[fileParams.history.length-1].id,
        documentType: documentType,
        level_id: '',
        code_primary: fileParamsEspecific.primaryCode,
        code_secondary: fileParamsEspecific.secondaryCode,
        description: fileParamsEspecific.name
      } ,// CSRF token
      fileType: ['mp4', 'pdf'],
      headers: {
        'Accept' : 'application/json',
        'Authorization': `Bearer ${token}`
      },
      testChunks: false,
      //throttleProgressCallbacks: 1,
    });

    //resumable.assignBrowse(file,true);
    resumable.addFile(file);

    resumable.on('fileAdded', function (file:any) { // trigger when file picked
      //showProgress();
      resumable.upload() // to actually start uploading.
    });

    resumable.on('fileProgress', function (file:any) { // trigger when file progress update
      console.log(Math.floor(file.progress() * 100));
      setLoading(Math.floor(file.progress() * 100));
    });


    resumable.on('fileError', function (file, response) { // trigger when there is any error
      alert('file uploading error.')
    });

    const PromiseSuccess = new Promise(resolve => {
      resumable.on('fileSuccess', async function (file:any, response:any) { // trigger when file upload complete
        response = JSON.parse(response);
        //console.log(response);
        resolve(response);
        //return response;
        //$('#videoPreview').attr('src', response.path);
        //$('.card-footer').show();
      });
    });

    const response = await PromiseSuccess;
    return response;
  }
}

async function selectFile({files}:any, element:any){
  let sizeFiles = element.current.files;
  sizeFiles.length>1?sizeFiles.shift():null;
  console.log("size conpleted",sizeFiles)
  console.log(element.current.files);


}


const uploadInvoice = async (invoiceFile:any) => {
    let formData = new FormData();
    console.log('invoiceFile', invoiceFile);
};

async function enviardatos({files}:any){ 
  const filesLocal = files;
  console.log("files",filesLocal);
  //const fileReader = new FileReader();
  //fileReader.onload = (e) => {
    //uploadInvoice(e.target.result);
  //};
  //fileReader.readAsDataURL(file);
  //console.log("event", event);
}

const renderFooter = (addFile: any, addFileEspecific:any, setDialogState:any, SetError: any, setLoading: any) => {
  return (
      <div className="flex flex-row justify-end space-x-4">
        <button 
          onClick={async() => {
            //if(!addFileEspecific.name){
              //SetError('errorNameFile');
              //return ;
            //}
            //else 
            if(!addFileEspecific.description){
              SetError('errorDescriptionFile');
              return ;
            }
            else if(!addFileEspecific.primaryCode){
              SetError('errorPrimaryCodeFile');
              return ;
            }
            else if(!addFileEspecific.secondaryCode){
              SetError('errorSecondaryCodeFile');
              return ;
            }
            else if(!addFileEspecific.file.current.state.files.length){
              SetError('errorFileFile');
              return ;
            }
            setDialogState(true);
            await postFile(addFile, addFileEspecific, setLoading)
            await addFile.actualizar();
            setDialogState(false);
            addFile.cambioEstado(false);
          }} 
          className="px-5 py-2 text-white rounded-lg bg-pantone-325"
        >
          Crear 
        </button>
        <button 
          onClick={()=>{
            addFile.cambioEstado(false);
          }} 
          className="px-4 py-2 text-white rounded-lg bg-pantone-1725"
        >
          Cerrar
        </button>
      </div>
  );
}

const cancelOptions = {label: ' ', icon: ' ', className: 'invisible '};
const uploadOptions = {label: ' ', icon: ' ', className: 'invisible '};


const DialogAddFile = (addFileParams: AddFile) => {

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
      message: "Ingrese el Codigo Primario",
      state: false
    },
    errorSecondaryCodeFile: {
      message: "Ingrese el Codigo Secundario",
      state: false
    },
    errorFileFile: {
      message: "Ingrese el Archivo",
      state: false
    },
  };

  const [errors, setErrors] = React.useState<any>(initialError);

  const [totalSize, setTotalSize] = useState(0);
  const toast = useRef(null);
  const fileUploadRef = useRef(null);

  const handleChange = (event:any, name:string) => {
    try{
      setInfoFile({
        ...infoFile,
        [name]: event.target.value
      })
      //category[`${name}`] = event.target.value;
    }
    catch (e){
      console.log("no se encontro el tipoo de dato");
    }
  }
  const refUploadFile = useRef<any|null>(null);

  const [infoFile, setInfoFile] = useState<AddFileEspecific>({
    name: '',
    description: '',
    primaryCode: '',
    secondaryCode: '',
    file: refUploadFile
  });
  console.log(addFileParams.history);
  const [newFolder, setNewFolder] = React.useState<string>("");
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewFolder(inputLevel);
  }

    const [value1, setValue1] = useState(0);

    const refUpdate = React.useRef<HTMLDivElement>(null);

  const [dialogState, setDialogState] = React.useState<boolean>(false);
  const SetError = (name: string) => {
    console.log('error',name);
    setErrors({
      ...errors,
      [name]:{
        message: errors[name].message,
        state: true
      }
    });
  }

  const [loading, setLoading] = React.useState<number|null>(null);

  return (
    <>
      <DialogLoading
        dialogState={dialogState}
        loading={loading}
      />
      <Dialog 
        header="Nuevo Archivo" 
        visible={addFileParams.estado} 
        onHide={() => addFileParams.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '40vw'}} 
        footer={()=>renderFooter(addFileParams,infoFile, setDialogState, SetError, setLoading)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8" ref={refUpdate}>
          <Toast ref={toast}></Toast>
          <div className="flex flex-col w-full space-y-1">
            <span className="p-float-label">
              <InputText id="name" onChange={(e) => handleChange(e,'description')} />
              <label htmlFor="name">Nombre</label>
              {errors['errorDescriptionFile'].state &&<span className="text-xs text-right text-red-500">* {errors['errorNameFile'].message}</span>}

            </span>
          </div>
          {/*
          <div className="flex flex-col w-full space-y-1">
            <span className="p-float-label">
              <InputText id="name" onChange={(e) => handleChange(e,'description')} />
              <label htmlFor="name">Descripcion</label>
              {errors['errorDescriptionFile'].state &&<span className="text-xs text-right text-red-500">* {errors['errorDescriptionFile'].message}</span>}
            </span>
          </div>
            */}
          <div className="flex flex-col w-full space-y-1">
            <span className="p-float-label">
              <InputText id="primaryCode" onChange={(e) => handleChange(e, 'primaryCode')} />
              <label htmlFor="primaryCode">Codigo Primario</label>
              {errors['errorPrimaryCodeFile'].state &&<span className="text-xs text-right text-red-500">* {errors['errorPrimaryCodeFile'].message}</span>}
            </span>
          </div>
          <div className="flex flex-col w-full space-y-1">
            <span className="p-float-label">
              <InputText id="secondaryCode" onChange={(e) => handleChange(e, 'secondaryCode')} />
              <label htmlFor="SecondaryCode">Codigo Secundario</label>
              {errors['errorSecondaryCodeFile'].state &&<span className="text-xs text-right text-red-500">* {errors['errorSecondaryCodeFile'].message}</span>}
            </span>
          </div>

          <div className="flex flex-col w-full space-y-1">
            <div className="card">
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

            {errors['errorFileFile'].state &&<span className="text-xs text-right text-red-500">* {errors['errorFileFile'].message}</span>}
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddFile;
