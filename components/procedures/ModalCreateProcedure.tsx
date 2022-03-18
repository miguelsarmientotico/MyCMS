import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useGetCustomSession } from "hooks/useCustomSession";
import { useRouter } from "next/router";


const ModalCreateProcedure = ({ visible, close, createProcedure }: any) => {
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      name: "",
      code: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido"),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    const file_id = router.query.file;
    console.log("Create:", file_id);
    let data = { ...formulario, file_id };
    createProcedure(data);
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
    <Dialog header="Crear Procedimiento" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
     
      <CustomInput
        label="Código"
        name="code"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.code && formik.touched.code}
        errors={formik.errors.code}
      />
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

export default ModalCreateProcedure
