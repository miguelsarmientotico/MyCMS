import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import CustomInputImageEdit from "components/evaluations/admin/forms/CustomInputImageEdit";
import { formToFormData } from "api/FetchData/Utils";
import CustomTextHtml from "components/evaluations/admin/forms/CustomTextHtml";
import { ActionShape } from "types/map/MapShape";

interface PropsModalEditMapAction {
  action: ActionShape;
  visible: boolean;
  close: () => void;
  editData: (id: number, data: FormData) => void;
}
const ModalEditMapAction = ({ action, visible, editData, close }: PropsModalEditMapAction) => {
  const [imageFile, setImageFile] = useState<File | null>();
  const [imageError, setImageError] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<any>(null);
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

  const onSubmit = async (formulario: any) => {
    console.log("FORMULARIO", formulario);
    // Existe una imagen
    if (imageFile || imageUrl) {

      let formData = formToFormData(formulario);
      if (imageFile) {
        formData.append('content', imageFile);
      }
      editData(action.id, formData);
    }
    else {
      setImageError("Campo Imagen Requerido");
    }
  }

  const resetForm = () => {
    formik.resetForm();
    setImageError("");
    setImageFile(null);
    setImageUrl(null);
  }


  const setFormImageCurrent = () => {
    if (action.content) {
      setImageUrl({
        src: action.content,
        name: action.title,
      });
    }
  }
  const setFormikValues = () => {
    let dataMapeada = {
      title: action.title,
      description: action.description,
      type_action: action.type_action,
    };
    formik.setValues(dataMapeada);
    setFormImageCurrent();

  }
  useEffect(() => {
    if (visible) {
      setFormikValues();
    } else {
      resetForm();
    }

  }, [visible])

  const handleChangeDescription = (text: any) => {
    formik.values.description = text;
  }

  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
        <Button label="Guardar" icon="pi pi-check" className="p-button-text" onClick={() => formik.handleSubmit()} />
      </div>
    );
  }

  return (
    <Dialog header="Editar Action" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>

      <CustomInput
        label="Título"
        name="title"
        value={formik.values.title}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.title && formik.touched.title}
        errors={formik.errors.title}
      />

      <CustomTextHtml label="Descripción" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description}></CustomTextHtml>
      <CustomInputImageEdit label="Imagen" imageFile={imageFile} setImageFile={setImageFile} error={imageError} setError={setImageError} imageUrl={imageUrl} setImageUrl={setImageUrl} />

    </Dialog>
  )
}

export default ModalEditMapAction
