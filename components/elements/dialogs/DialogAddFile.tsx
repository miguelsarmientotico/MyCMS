import React, { useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import { FileUpload } from 'primereact/fileupload';
import { ProgressBar } from 'primereact/progressbar';
import { Button } from 'primereact/button';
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

async function postFile(file:any, fileParams:AddFile, config: any, addLoading: any, numFiles: number){ 
  const formData = new FormData();
  const documentType:number = IdTypeDocument(file.type);
  //console.log("tipo de documento: "+files[0].type);
  //console.log("documentType", documentType);
  formData.append("file", file);
  //console.log("file", files[0]);
  formData.append("parent_id", fileParams.history[fileParams.history.length-1].id);
  //console.log("parent_id", fileParams.history[fileParams.history.length-1].id);
  formData.append("documentType", `${documentType}`);
  //console.log("documentType", `${documentType}`);
  formData.append("level_id", '');
  //console.log("formData", formData);
  const token = await GetToken();

  console.log('documentType', documentType)
  if (documentType!==3){
    console.log('no es video');
    try{
      //const levelsData = await fetch(process.env.RELENG_API_HOST+"createFilesStorage", settings);
      const levelsData = await axios.post(`${process.env.RELENG_API_HOST}createFilesStorage`, formData, {
        headers: {'Authorization': `Bearer ${token}`},
        //onUploadProgress: config.onUploadProgress
        onUploadProgress: function(progressEvent:any) {
        //let percentCompleted = Math.round((progressEvent.loaded * 100)/progressEvent.total);
          addLoading(Math.floor(((progressEvent.loaded/progressEvent.total)*100)));
        }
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

    console.log('este documento es un video');
    let resumable = new Resumable({
      target: `${process.env.RELENG_API_HOST}createFilesStorage`,
      query:{
        _token:'{{ csrf_token() }}',
        parent_id: fileParams.history[fileParams.history.length-1].id,
        documentType: documentType,
        code_primary:'',
        code_secondary:'',
        description:''
      } ,// CSRF token
      fileType: ['mp4', 'pdf'],
      headers: {
        'Accept' : 'application/json',
        'Authorization': `Bearer ${token}`
      },
      testChunks: false,
      chunkSize: 2*1024*1024
      //throttleProgressCallbacks: 1,
    });

    //resumable.assignBrowse(file,true);
    resumable.addFile(file);

  resumable.on('fileAdded', function (file:any) { // trigger when file picked
    //showProgress();
    resumable.upload() // to actually start uploading.
  });

  resumable.on('fileProgress', function (file:any) { // trigger when file progress update
    addLoading((Math.floor(file.progress() * 100)));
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
    //await resumable.upload()
    //resumable.on('fileAdded', function (file:any) { // trigger when file picked
    //showProgress();
    //resumable.upload() // to actually start uploading.
    //});

    //resumable.on('fileProgress', function (file:any) { // trigger when file progress update
    //updateProgress(Math.floor(file.progress() * 100));
    //});

    //resumable.on('fileSuccess', function (file:any, response:any) { // trigger when file upload complete
    //response = JSON.parse(response);
    //console.log('respppp',response);
    //$('#videoPreview').attr('src', response.path);
    //$('.card-footer').show();
    //});

    //resumable.on('fileError', function (file:any, response:any) { // trigger when there is any error
    //alert('file uploading error.')
    //});
  }
}

async function uploadFile({files}:any,fileParams:AddFile, addLoading: any){
  let sizeFiles = files.length;
  let sizeCompleted = 0;
  const config = {
    onUploadProgress: function (progressEvent:any) {
      let percentCompleted = ((progressEvent.loaded*100)/progressEvent.total);
      console.log("size conpleted",percentCompleted)
    }
  }
  console.log("size conpleted",sizeCompleted)

  let numFiles = files.length;
  return Promise.all(files.map(async(file:any)=>{
    await postFile(file, fileParams, config, addLoading, numFiles);
  }));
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


const DialogAddFile = (addFileParams: AddFile) => {

  const [totalSize, setTotalSize] = useState(0);
  const toast = useRef(null);
  const fileUploadRef = useRef(null);






  console.log(addFileParams.history);
  const [newFolder, setNewFolder] = React.useState<string>("");
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewFolder(inputLevel);
  }

    const [value1, setValue1] = useState(0);

    const refUpdate = React.useRef<HTMLDivElement>(null);
  const [dialogState, setDialogState] = React.useState<boolean>(false);
  const [loading, setLoading] = React.useState<number|null>(null);
  const addLoading = (num:number) =>{
    setLoading(loading! + num);
  }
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
      baseZIndex={10}
    >
      <div className="flex flex-col w-full " ref={refUpdate}>
        <Toast ref={toast}></Toast>
        <div className="card">
          <FileUpload 
            name="files[]" 
            url="https://primefaces.org/primereact/showcase/upload.php" 
            mode="advanced"
            multiple 
            //onUpload={onUpload} 
            chooseOptions={{label:"Anadir",  style:{backgroundColor:"#4d4d4d", borderColor: "#4d4d4d"}}}
            uploadOptions={{label:"Subir",  style:{backgroundColor:"#00778b", borderColor: "#00778b"}}}
            cancelOptions={{label:"Cancelar",  style:{backgroundColor:"#d22630", borderColor: "#d22630"}}}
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
            uploadHandler={async(e)=>{
              setDialogState(true);
              const res = await uploadFile(e, addFileParams,addLoading)
              await addFileParams.actualizar();
              console.log("addFileParams",addFileParams);
              setDialogState(false);
              addFileParams.cambioEstado(false);
            }}
             />
        </div>
      </div>
    </Dialog>
      </>
  );
}
export default DialogAddFile;
