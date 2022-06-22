import React, { useEffect, useRef, useState } from 'react'
import FileToUpload from '../utilities/FileToUpload';
import DropZone from './DropZone';
import { Toast } from 'primereact/toast';
import router from 'next/router';
import { ProgressBar } from 'primereact/progressbar';
import { Button } from 'primereact/button';
import ReactPlayer from 'react-player';
const Video = ({ url }: any) => {
  if (url) {
    return (

      <div className='space-y-3'>
        <div className='flex items-center justify-center align-center'>
          <div className='w-72'>
            <ReactPlayer url={url} controls={true} width="100%" height="100%" className=""></ReactPlayer>

          </div>
        </div>

      </div>
    )
  }
  return null;
}

const EditVideo = ({ equipment, session, setEquipment }: any) => {

  const [file, setFile] = useState<File | null>();
  const [progressL, setprogressL] = useState(0);
  const [viewProgress, setViewProgress] = useState(false);
  const toast = useRef<any>();
  const uploaderVideo = useRef<any>(null);

  // Component Destroy
  useEffect(() =>
    () => cancelarUpload()
    , []);

  const updateEquipmentHandler = () => {
    if (file) {
      setViewProgress(true)
      let url = `/equipments/update/${equipment.id}`;
      let uploader = new FileToUpload(file, session.accessToken, 'new_video', url);
      uploader.uploadFile(setprogressL, uploadSuccess, uploadFiled);
      uploaderVideo.current = uploader;
    }
  }
  const resetForm = () => {
    setFile(null);
    setprogressL(0);
    setViewProgress(false);
  }
  const uploadSuccess = (payload: any) => {
    let equipo = payload.data.Equipo;
    setEquipment(equipo);
    resetForm();
    toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });
  }
  const uploadFiled = () => {
    resetForm();
    toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrio un error', life: 3000 });
  }
  const cancelarUpload = () => {
    if (uploaderVideo && uploaderVideo.current) {
      uploaderVideo.current.cancelUpload();
    }
    resetForm();
  }

  const changeFile = (file: any) => {
    if (file == null) {
      cancelarUpload();
    }
    setFile(file);
  }



  return (
    <div className='mt-5'>
      <Toast ref={toast} position="top-right" />
      <Video url={equipment.video} />
      <div className='text-lg text-black dark:text-white font-semibold'>Actualizar Video del Interactivo</div>
      <div>
        <DropZone files={file} setFiles={changeFile} format={".mp4, |video/*"} size={1228800000} />
      </div>
      {
        viewProgress ?
          <ProgressBar className='mt-4' value={progressL} style={{ fontSize: '14px' }}></ProgressBar>
          : null
      }

      <div className='flex justify-end space-x-4 mt-10'>
        {

          <Button label="ACTUALIZAR" disabled={viewProgress} icon="pi pi-check" className="p-button-outlined p-button-success p-button-sm" onClick={() => {
            updateEquipmentHandler();
          }} />
        }
        <Button label="CANCELAR" icon="pi pi-times" className="p-button-outlined p-button-danger p-button-sm" onClick={() => {
          cancelarUpload();
        }} />
      </div>

    </div>
  )
}

export default EditVideo
