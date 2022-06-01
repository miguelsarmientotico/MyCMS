import React, { useRef, useState } from 'react'
import FileToUpload from '../utilities/FileToUpload';
import DropZone from './DropZone';
import { Toast } from 'primereact/toast';
import router from 'next/router';
import { ProgressBar } from 'primereact/progressbar';
import { Button } from 'primereact/button';


const EditVideo = ({ equipment, session }: any) => {
  const [file, setFile] = useState<File | null>();
 
  const [progressL, setprogressL] = useState(0);
  const [viewProgress, setViewProgress] = useState(false);
  const toast = useRef<any>();
  const updateEquipmentHandler = () => {
    if (file) {
      setViewProgress(true)
      let uploader = new FileToUpload(file, equipment.id, session.accessToken, 'new_video', "/equipments/update");
      uploader.uploadFile(setprogressL, toast, setViewProgress);
    }

  }


  return (
    <div className='mt-5'>
      <Toast ref={toast} position="top-right" />
      
      <div className='text-lg text-black dark:text-white font-semibold'>Actualizar Video del Interactivo</div>
      <div>
        <DropZone files={file} setFiles={setFile} format={".mp4, |video/*"} size={1228800000} />
      </div>
      {
        viewProgress ?
          <ProgressBar className='mt-4' value={progressL} style={{ fontSize: '14px' }}></ProgressBar>
          : null
      }

      <div className='flex justify-end space-x-4 mt-10'>
        {
         
            
            <Button label="ACTUALIZAR" icon="pi pi-check" className="p-button-outlined p-button-success p-button-sm"  onClick={()=>{
              updateEquipmentHandler();
            }}/>
        }
        <Button label="VOLVER" icon="pi pi-times" className="p-button-outlined p-button-danger p-button-sm" onClick={() => { router.back();} }/>
      </div>

    </div>
  )
}

export default EditVideo
