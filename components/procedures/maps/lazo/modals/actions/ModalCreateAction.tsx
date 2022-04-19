import { formToFormData } from 'api/FetchData/Utils';
import ButtonAddonDelete from 'components/evaluations/admin/forms/ButtonAddonDelete';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomInputImage from 'components/evaluations/admin/forms/CustomInputImage';
import CustomInputImageEdit from 'components/evaluations/admin/forms/CustomInputImageEdit';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react';
import { GithubPicker } from 'react-color';
import * as Yup from 'yup'

interface ImageDrop {
  imageFile: any;
  error: string;
}
const ModalCreateAction = ({ visible, close, saveData }: any) => {

  const [imageFile, setImageFile] = useState<File | null>();
  const [imageError, setImageError] = useState<string>("");
  useEffect(() => {
    resetForm();
  }, [visible])

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      type_action: 2
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Campo requerido"),
      description: Yup.string().required("Campo requerido")
    }),
    onSubmit: (valores) => onSubmit(valores)
  });
  const handleChangeDescription = (text: any) => {
    formik.values.description = text;
  }

  const onSubmit = async (formulario: any) => {
    if (imageFile) {
      let formData = formToFormData(formulario);
      formData.append('content', imageFile);
      saveData(formData);
    }
    else {
      setImageError("Campo Imagen Requerido");
    }
  }

  const resetForm = () => {
    formik.resetForm();
    setImageError("");
    setImageFile(null);
  }


  const footer = (
    <React.Fragment>
      <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
      <Button label="Guardar" icon="pi pi-check" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );
  return (
    <Dialog
      draggable={false}
      header={<div className='font-bold'>Crear Acción</div>}
      visible={visible}
      footer={footer}
      style={{ width: '60vw' }}
      onHide={close}
    >

      <CustomInput
        label="Título"
        name="title"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.title && formik.touched.title}
        errors={formik.errors.title}
      />

      <CustomTextHtml label="Descripción" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description}></CustomTextHtml>
      <CustomInputImage label="Imagen" imageFile={imageFile} setImageFile={setImageFile} error={imageError} setError={setImageError}></CustomInputImage>

    </Dialog>
  );
}

export default ModalCreateAction;