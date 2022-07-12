import React, { useEffect, useRef, useState } from 'react'
import FileToUpload from '../utilities/FileToUpload';
import DropZone from './DropZone';
import { Toast } from 'primereact/toast';
import router from 'next/router';
import { ProgressBar } from 'primereact/progressbar';
import { Button } from 'primereact/button';
import ReactPlayer from 'react-player';
import { CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import CustomAlertMessage, { EnumStateResponse } from 'components/admin/utils/CustomAlertMessage';
import UploadFileService, { ConfiguractionUpload} from 'api/Utils/Upload/UploadFileService';

const LinkCompilado = ({ equipment }: any) => {

  if (equipment?.url_iteractivo) {
    return <div className='mb-2'><CustomButtonShowLink
      href={{
        pathname: "/interactivo/despiece",
        query: { equipo_id: equipment.id }
      }}
      label="Ver Compilado"
      target_blank={true}
    />
    </div>
  }
  return null;
}




const EditInteractivo = ({ equipment, session, setEquipment }: any) => {

  const [file, setFile] = useState<File | null>();
  const [progressL, setprogressL] = useState(0);
  const [viewProgress, setViewProgress] = useState(false);
  const toast = useRef<any>();
  const uploaderVideo = useRef<any>(null);
  const [state, setState] = useState(EnumStateResponse.NULL);
  // Component Destroy
  useEffect(() =>
    () => cancelarUpload()
    , []);


    const uploadFile = () => {
      if (file) {
        setViewProgress(true)
        setState(EnumStateResponse.NULL);
  
        let config: ConfiguractionUpload = {
          parameter: "new_interactivo",
          file,
          pathUrl: `/equipments/update/${equipment.id}`,
          fileType:'zip'
        }
        let uploader = new UploadFileService(session.accessToken, config);
        uploader.uploadFile(setprogressL, uploadSuccess, uploadFailed);
        uploaderVideo.current = uploader;
      }
    }
  
    const resetForm = () => {
      setFile(null);
      resetProgress();
    }
    const uploadSuccess = (payload: any) => {
      let equipo = payload.data.Equipo;
      setEquipment(equipo);
      resetForm();
      setState(EnumStateResponse.SUCCESS);
    }
  
    const resetProgress = () => {
      setprogressL(0);
      setViewProgress(false);
    }
    const uploadFailed = () => {
      resetProgress();
      setState(EnumStateResponse.FAILED);
    }
  
    const cancelarUpload = () => {
      if (uploaderVideo.current) {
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
      <LinkCompilado equipment={equipment} />
      <div className='text-lg text-black dark:text-white font-semibold'>Actualizar Compilado de Interactivo</div>
      <CustomAlertMessage state={state} />
     
      <div>
        <DropZone files={file} setFiles={changeFile} format={"application/zip, application/x-zip-compressed, multipart/x-zip"} size={1228800000} />
      </div>
      {
        viewProgress ?
          <ProgressBar className='mt-4' value={progressL} style={{ fontSize: '14px' }}></ProgressBar>
          : null
      }

      <div className='flex justify-end space-x-4 mt-10'>
        {
          <Button label="ACTUALIZAR" disabled={viewProgress} icon="pi pi-check" className="p-button-outlined p-button-success p-button-sm" onClick={() => {
          //  uploadFile();
          }} />
        }
        <Button label="CANCELAR" icon="pi pi-times" className="p-button-outlined p-button-danger p-button-sm" onClick={() => {
          cancelarUpload();
        }} />
      </div>

    </div>
  )
}

export default EditInteractivo
