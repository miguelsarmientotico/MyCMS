import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useRouter } from "next/router";
import { LEVEL_ROOT_ID } from "types/Constantes";
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA } from "types/FolderTypes";


const ModalCreateFile = ({ visible, close, saveData }: any) => {
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      name: "",
      documentType: TIPO_DOCUMENTO_CARPETA_CONTENEDORA
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido"),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    const level_id = router.query.id? router.query.id : LEVEL_ROOT_ID;
    let data = { ...formulario, level_id };
    saveData(data);
  }

  const resetForm = () => {
    formik.resetForm();
  }

  useEffect(() => {
    resetForm();
  }, [visible])


  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
        <Button label="Guardar" icon="pi pi-check" className="p-button-text" onClick={() => formik.handleSubmit()} />

      </div>
    );
  }

  return (
    <Dialog header="Crear Folder" draggable={false} visible={visible} breakpoints={{ '960px': '50vw', '640px': '90vw' }} style={{ width: '40vw' }} footer={renderFooter} onHide={close}>
       <CustomInput
        label="Nombre"
        name="name"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name && formik.touched.name}
        errors={formik.errors.name}
      />
     

    </Dialog>
  )
}

export default ModalCreateFile
