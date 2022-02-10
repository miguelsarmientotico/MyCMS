import React, { useRef, useState } from 'react'
import FileToUpload from '../utilities/FileToUpload';
import DropZone from './DropZone';
import { Toast } from 'primereact/toast';
import router from 'next/router';
import { ProgressBar } from 'primereact/progressbar';

const EditVideo = ({ equipment, session }: any) => {
  const [file, setFile] = useState<File | null>();
  const toast = useRef<any>(null);
  const [waitUpdate, setWaitUpdate] = useState(false);
  const [progressL, setprogressL] = useState(0);
  const [viewProgress, setViewProgress] = useState(false);

  const updateEquipmentHandler = () => {
    if (file) {
      setViewProgress(true)
      let uploader = new FileToUpload(file, equipment.id, session.accessToken, 'new_video', "/equipments/update");
      uploader.uploadFile(setprogressL, toast, setViewProgress);
    }

  }


  return (
    <div className='mt-10'>
      <Toast ref={toast} position="top-right" />
      <div className='text-lg text-black dark:text-white font-semibold'>Actualizar Video del Interactivo</div>
      <div>
        <DropZone files={file} setFiles={setFile} format={".mp4, |video/*"} size={1228800000} />
      </div>
      {
        viewProgress ?
          <ProgressBar value={progressL}></ProgressBar>
          : null
      }

      <div className='flex justify-end space-x-4 mt-10'>
        {
          waitUpdate ?
            <div className='text-white rounded-md px-2 py-1 bg-green-500'>
              <i className="pi pi-spin pi-spinner" style={{ 'fontSize': '2em' }}></i>
            </div>
            :
            <button className='text-white rounded-md px-2 py-1 bg-green-500' onClick={async () => {
              //setWaitUpdate(true);
              try {
                updateEquipmentHandler();
                //toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });
                //setWaitUpdate(false);
              } catch (err) {
                //toast.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
              }
            }} >Actualizar</button>
        }
        <button className='text-black rounded-md px-2 py-1 border border-gray-400 dark:text-gray-200' onClick={() => { router.back() }}> Volver</button>
      </div>

    </div>
  )
}

export default EditVideo
