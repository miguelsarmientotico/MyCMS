import React, { useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import { FileUpload } from 'primereact/fileupload';
import { ProgressBar } from 'primereact/progressbar';
import { Button } from 'primereact/button';
import { Tooltip } from 'primereact/tooltip';
import { Tag } from 'primereact/tag';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {ImageLevel} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {EnlaceHistory} from 'types/fileManager';
import axios from 'axios';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';


interface AddFile{
  levelParams: Level;
  fileParams: File;
  imageParams?: ImageLevel;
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

async function postFile(file:any, fileParams:AddFile, config: any){ 
  const formData = new FormData();
  const base64Image = await getBase64(file);
  console.log(base64Image);
  const documentType:number = IdTypeDocument(file.type);
  const args = {
    images:[
      {
        base64: base64Image,
        format: "",
        url: "",
        name: "",
        level_id: fileParams.history[fileParams.history.length-1].id,
        status: "",
        id: 0
      }
    ]
  }
  //console.log("tipo de documento: "+files[0].type);
  //console.log("documentType", documentType);
  //formData.append("images", args);
  console.log("file", btoa(file));
  //formData.append("parent_id", fileParams.history[fileParams.history.length-1].id);
  //console.log("parent_id", fileParams.history[fileParams.history.length-1].id);
  //formData.append("documentType", `${documentType}`);
  //console.log("documentType", `${documentType}`);
  //formData.append("level_id", '');
  //console.log("formData", formData);
  console.log("args",args);
  const token = await GetToken();
  try{
    //const levelsData = await fetch(process.env.RELENG_API_HOST+"createFilesStorage", settings);
    const levelsData = await axios.post(`${process.env.RELENG_API_HOST}createImages`, args, {
      headers: {'Authorization': `Bearer ${token}`},
      onUploadProgress: config.onUploadProgress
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

const getBase64 = (file:any) =>
  new Promise((resolve, reject) => {
  const reader = new FileReader();
  if (file) {
    reader.readAsDataURL(file);
  }
  reader.onload = () => {
    resolve(reader.result);
  };
  reader.onerror = error => {
    reject(error);
  };
});

async function uploadFile({files}:any,fileParams:AddFile){
  let sizeFiles = files.length;
  let sizeCompleted = 0;
  const config = {
    onUploadProgress: function (progressEvent:any) {
      let percentCompleted = ((progressEvent.loaded*100)/progressEvent.total);
      console.log("size conpleted",percentCompleted)
    }
  }
  console.log("size conpleted",sizeCompleted)

  return Promise.all(files.map(async(file:any)=>{
    await postFile(file, fileParams, config);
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


const DialogAddImageLevel = (addFileParams: AddFile) => {

  const [totalSize, setTotalSize] = useState(0);
  const toast = useRef(null);
  console.log(addFileParams.history);
  const [newFolder, setNewFolder] = React.useState<string>("");
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewFolder(inputLevel);
  }

  const [value1, setValue1] = useState(0);

  const refUpdate = React.useRef<HTMLDivElement>(null);

  const [dialogState, setDialogState] = React.useState<boolean>(false);
  return (

    <>
      <DialogLoading
        dialogState={dialogState}
      />
      <Dialog 
        header="Agregar Folder" 
        visible={addFileParams.estado} 
        onHide={() => addFileParams.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '50vw'}} 
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8" ref={refUpdate}>
          <Toast ref={toast}></Toast>


          <div className="card">
            <FileUpload 
              name="files[]" 
              url="https://primefaces.org/primereact/showcase/upload.php" 
              mode="advanced"
              multiple 
              //onUpload={onUpload} 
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
              uploadHandler={async(e)=>{

                setDialogState(true);
                console.log("add")
                const res = await uploadFile(e, addFileParams)
                await addFileParams.actualizar();
                console.log("se actualizp");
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
export default DialogAddImageLevel;
