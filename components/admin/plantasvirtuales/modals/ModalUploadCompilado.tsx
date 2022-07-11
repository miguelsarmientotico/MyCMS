import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useRef, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useGetCustomSession } from "hooks/useCustomSession";
import { useRouter } from "next/router";
import { getMapTypes } from "api/FetchData/procedures/MapService";
import CustomDropdown from "components/evaluations/admin/forms/CustomDropdown";
import CustomInputImage, { IMAGE_SVG } from "components/evaluations/admin/forms/CustomInputImage";
import { formToFormData } from "api/FetchData/Utils";
import DropZone from "components/admin/equipments/edit/DropZone";
import CustomAlertMessage, { EnumStateResponse } from "components/admin/utils/CustomAlertMessage";
import UploadFileService, { ConfiguractionUpload } from "api/Utils/Upload/UploadFileService";
import { ProgressBar } from "primereact/progressbar";
import { confirmDialog } from "primereact/confirmdialog";

interface PropsModalUploadCompilado {
  visible: boolean;
  close: (update: boolean) => void;
  plant: any;
  session: any;
}
const ModalUploadCompilado = ({ visible, close, session, plant }: PropsModalUploadCompilado) => {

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
        pathUrl: `/equipments/update/386`,
        fileType: 'zip'
      }
      let uploader = new UploadFileService(session?.accessToken, config);
      uploader.uploadFile(setprogressL, uploadSuccess, uploadFailed);
      uploaderVideo.current = uploader;
    }
  }


  const resetForm = () => {
    setFile(null);
    resetProgress();
  }
  const uploadSuccess = (payload: any) => {
    resetForm();
    setState(EnumStateResponse.SUCCESS);
    close(true);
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
    console.log("Cancelar Upload");
    if (uploaderVideo.current) {
      uploaderVideo.current.cancelUpload();
    }
  }

  const changeFile = (file: any) => {
    if (file == null) {
      cancelarUpload();
      resetForm();
    }
    setFile(file);
  }

  const resetModal = () => {
    resetForm();
    resetProgress();
    setState(EnumStateResponse.NULL);
  }
  useEffect(() => {
    if (visible) {
      resetModal();
    }


  }, [visible])

  const confirmCloseModal = () => {
    confirmDialog({
      message: '¿Estas seguro de cancelar de cancelar la operación?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: "Si",
      rejectLabel: "No",
      accept: () => {
        cancelarUpload();
        close(false);
      },
      reject: () => { }
    });
  }

  const closeModal = () => {
    cancelarUpload();
    close(false);
  }



  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={closeModal} />
        <Button label="Guardar" icon="pi pi-check" disabled={viewProgress} className="p-button-text" onClick={uploadFile} />
      </div>
    );
  }

  return (
    <Dialog
      header={"Actualizar Compilado"}
      draggable={false}
      visible={visible}
      breakpoints={{ '960px': '75vw', '640px': '90vw' }}
      style={{ width: '50vw' }}
      footer={renderFooter}
      onHide={closeModal}>

      <div className='text-lg text-black dark:text-white font-semibold'>{plant?.name}</div>
      <CustomAlertMessage state={state} />
      <div>
        <DropZone files={file} setFiles={changeFile} format={"application/zip, application/x-zip-compressed, multipart/x-zip"} size={1228800000} />
      </div>
      {
        viewProgress ?
          <ProgressBar className='mt-4' value={progressL} style={{ fontSize: '14px' }}></ProgressBar>
          : null
      }


    </Dialog>
  )
}

export default ModalUploadCompilado
