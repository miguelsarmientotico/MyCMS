import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useRouter } from "next/router";
import CustomInputArea from "components/evaluations/admin/forms/CustomInputArea";


const ModalCreateEquipment = ({ visible, close, createData }: any) => {
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      code: "",
      name: "",
      name_english:"",
      description_1:"",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido"),
      name_english: Yup.string().required("Campo requerido"),
      code: Yup.string().required("Campo requerido"),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    const file_id = router.query.id;
    let data = { ...formulario, file_id };
    createData(data);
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
    <Dialog header="Crear Equipo" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
     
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
       <CustomInput
        label="Nombre en Ingles"
        name="name_english"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name_english && formik.touched.name_english}
        errors={formik.errors.name_english}
      />
       <CustomInputArea
        label="Descripción Primaria del Equipo"
        name="description_1"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.description_1 && formik.touched.description_1}
        errors={formik.errors.description_1}
      />
     

    </Dialog>
  )
}

export default ModalCreateEquipment
