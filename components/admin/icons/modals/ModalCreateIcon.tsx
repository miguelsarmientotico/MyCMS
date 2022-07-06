import React, { useEffect, useRef, useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { isFormatImageFiles } from 'api/Utils/ValidateFilesImage';
import ErrorMessageForm from 'components/admin/utils/ErrorMessageForm';
import CustomFileUpload from 'components/evaluations/admin/forms/CustomFileUpload';


interface PropModalCreateIcon {
  visible: boolean;
  close: () => void;
  saveData: (filesIcon: File[]) => void;
}
const ModalCreateIcon = ({ visible, close, saveData }: PropModalCreateIcon) => {

  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (visible) {
      setErrors([]);
    }
  }, [visible])


  const isFormValid = (files: File[]) => {
    const { isValid, errorsMessage } = isFormatImageFiles(files);
    setErrors(errorsMessage)
    return isValid;
  }

  const handleUpload = (files: File[]) => {
    if (isFormValid(files)) {
      saveData(files);
    }
  }

  return (
    <>
      <Dialog
        header="Nuevo Icono"
        draggable={false}
        visible={visible}
        onHide={close}
        breakpoints={{ '960px': '75vw' }}
        style={{ width: '50vw' }}
        baseZIndex={10}
      >
        <ErrorMessageForm errors={errors} />
        <CustomFileUpload uploadHandler={handleUpload} accept="image/*" />
      </Dialog>
    </>
  );
}
export default ModalCreateIcon;
