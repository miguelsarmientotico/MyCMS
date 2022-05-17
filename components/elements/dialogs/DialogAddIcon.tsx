import React, { useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import { FileUpload } from 'primereact/fileupload';
import { ProgressBar } from 'primereact/progressbar';
import { Button } from 'primereact/button';
import { Tooltip } from 'primereact/tooltip';
import { Tag } from 'primereact/tag';
import { Level } from 'types/fileManager'
import { Icon } from 'types/fileManager'
import { Dialog } from 'primereact/dialog';
import { GetToken } from 'api/RelengAPI/RelengAPI';
import { EnlaceHistory } from 'types/fileManager';
import axios from 'axios';
import { DialogLoading } from 'components/elements/dialogs/DialogLoading';
import Resumable from 'resumablejs';

interface AddIcons {
  icon: Icon | null;
  estado: boolean;
  cambioEstado: any;
  history: any;
  updateHistory: any;
  actualizar: any
}

const audio: string = "audio/basic,audio/aiff,audio/mpeg,application/ogg,audio/midi,audio/wave";
const video: string = "video/mp4,video/avi,video/webm";
const document: string = "application/pdf";
const compress: string = "application/x-gzip,application/zip,application/x-rar-compressed";
const image: string = "image/png,image/x-icon,image/bmp,image/gif,image/webp,image/jpeg";

const IdTypeDocument = (typefile: string): number => {
  if (document.includes(typefile))
    return 2;
  if (video.includes(typefile))
    return 3;
  if (audio.includes(typefile))
    return 0;
  if (compress.includes(typefile))
    return 0;
  if (image.includes(typefile))
    return 5;
  return 0;
}

async function postFile(file: any, fileParams: AddIcons, config: any) {
  const formData = new FormData();
  const documentType: number = IdTypeDocument(file.type);
  //console.log("tipo de documento: "+files[0].type);
  //console.log("documentType", documentType);
  formData.append("icons[]", file);
  //console.log("file", files[0]);
  //formData.append("parent_id", fileParams.history[fileParams.history.length-1].id);
  //console.log("parent_id", fileParams.history[fileParams.history.length-1].id);
  //formData.append("documentType", `${documentType}`);
  //console.log("documentType", `${documentType}`);
  //formData.append("level_id", '');
  //console.log("formData", formData);
  const token = await GetToken();

  console.log('documentType', documentType)
  if (documentType !== 3) {
    console.log('no es video');
    try {
      //const levelsData = await fetch(process.env.RELENG_API_HOST+"createFilesStorage", settings);
      const levelsData = await axios.post(`${process.env.RELENG_API_HOST}createIconStorage`, formData, {
        headers: { 'Authorization': `Bearer ${token}` },
        onUploadProgress: config.onUploadProgress
        //onUploadProgress: function(progressEvent:any) {
        //let percentCompleted = Math.round((progressEvent.loaded * 100)/progressEvent.total);
        //   setProgressLoadFile(percentCompleted);
        //console.log(progressEvent.loaded);
        //}
      })
      const respuesta = await levelsData.data
      console.log("respuesta");
      console.log(respuesta);
      return {
        props: {
          data: respuesta.data,
        },
      };
    }
    catch (error) {
      console.log("error", error);
    }
  }
  else {

    console.log('este documento es un video');
    let resumable = new Resumable({
      target: `${process.env.RELENG_API_HOST}createFilesStorage`,
      query: {
        _token: '{{ csrf_token() }}',
        parent_id: fileParams.history[fileParams.history.length - 1].id,
        documentType: documentType,
        code_primary: '',
        code_secondary: '',
        description: ''
      },// CSRF token
      fileType: ['mp4', 'pdf'],
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      testChunks: false,
      //throttleProgressCallbacks: 1,
    });

    //resumable.assignBrowse(file,true);
    resumable.addFile(file);

    resumable.on('fileAdded', function (file: any) { // trigger when file picked
      //showProgress();
      resumable.upload() // to actually start uploading.
    });

    //resumable.on('fileProgress', function (file:any) { // trigger when file progress update
    //updateProgress(Math.floor(file.progress() * 100));
    //});

    const PromiseSuccess = new Promise(resolve => {
      resumable.on('fileSuccess', async function (file: any, response: any) { // trigger when file upload complete
        response = JSON.parse(response);
        resolve(response);
      });
    });

    const response = await PromiseSuccess;
    return response;
  }
}

async function uploadFile({ files }: any, fileParams: AddIcons) {
  //let sizeFiles = files.length;
  let sizeCompleted = 0;
  const config = {
    onUploadProgress: function (progressEvent: any) {
      let percentCompleted = ((progressEvent.loaded * 100) / progressEvent.total);
      console.log("size conpleted", percentCompleted)
    }
  }
  console.log("size conpleted", sizeCompleted)

  return Promise.all(files.map(async (file: any) => {
    await postFile(file, fileParams, config);
  }));
}

const uploadInvoice = async (invoiceFile: any) => {
  let formData = new FormData();
  console.log('invoiceFile', invoiceFile);
};

async function enviardatos({ files }: any) {
  const filesLocal = files;
  console.log("files", filesLocal);
  //const fileReader = new FileReader();
  //fileReader.onload = (e) => {
  //uploadInvoice(e.target.result);
  //};
  //fileReader.readAsDataURL(file);
  //console.log("event", event);
}


const DialogAddIcon = (addIcon: AddIcons) => {

  const [totalSize, setTotalSize] = useState(0);
  const toast = useRef(null);
  const fileUploadRef = useRef(null);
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
        header="Nuevo Icono"
        draggable={false}
        visible={addIcon.estado}
        onHide={() => addIcon.cambioEstado(false)}
        breakpoints={{ '960px': '75vw' }}
        style={{ width: '50vw' }}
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
              chooseLabel="Añadir"
              uploadLabel="Subir"
              cancelLabel="Cancelar"
              previewWidth={100}
              customUpload={true}
              emptyTemplate={
                <p className="p-m-0">Arrastre y suelte archivos aquí para subir.</p>
              }
             
              itemTemplate={null}
              headerTemplate={null}
              uploadHandler={async (e) => {
                setDialogState(true);
                const res = await uploadFile(e, addIcon)
                await addIcon.actualizar();
                console.log("addFileParams", addIcon);
                setDialogState(false);
                addIcon.cambioEstado(false);
              }}
            />
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogAddIcon;
