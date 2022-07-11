import React, { useEffect, useRef, useState } from 'react'
import DropZone from './DropZone';
import { ProgressBar } from 'primereact/progressbar';
import { Button } from 'primereact/button';
import ReactPlayer from 'react-player';
import UploadFileService, { ConfiguractionUpload } from 'api/Utils/Upload/UploadFileService';
import CustomAlertMessage, { EnumStateResponse } from 'components/admin/utils/CustomAlertMessage';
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


interface PropsEditVideo {
  equipment: any;
  session: any;
  setEquipment: any;
}

const EditVideo = ({ equipment, session, setEquipment }: PropsEditVideo) => {

  const [file, setFile] = useState<File | null>();
  const [progressL, setprogressL] = useState(0);
  const [viewProgress, setViewProgress] = useState(false);
  const uploaderVideo = useRef<UploadFileService | null>(null);
  const [state, setState] = useState(EnumStateResponse.NULL);

  // Component Destroy
  useEffect(() =>
    () => {
      cancelarUpload()
    }
    , []);

  const uploadFile = () => {
    if (file) {
      setViewProgress(true)
      setState(EnumStateResponse.NULL);

      let config: ConfiguractionUpload = {
        parameter: "new_video",
        file,
        pathUrl: `/equipments/update/${equipment.id}`,
        fileType: 'mp4'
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
      <Video url={equipment.video} />
      <div className='text-lg text-black dark:text-white font-semibold'>Actualizar Video del Interactivo</div>
      <CustomAlertMessage state={state} />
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
            uploadFile();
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
