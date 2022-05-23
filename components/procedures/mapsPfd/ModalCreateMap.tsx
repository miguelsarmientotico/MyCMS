import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useGetCustomSession } from "hooks/useCustomSession";
import { useRouter } from "next/router";
import { getMapTypes } from "api/FetchData/procedures/MapService";
import CustomDropdown from "components/evaluations/admin/forms/CustomDropdown";
import CustomInputImage, { IMAGE_SVG } from "components/evaluations/admin/forms/CustomInputImage";
import { formToFormData } from "api/FetchData/Utils";
import { EnumTypeMap } from "types/map/Map";


interface PropsModalCreateMap {
  visible: boolean;
  close: () => void;
  saveData: any;
}
const ModalCreateMap = ({ visible, close, saveData }: PropsModalCreateMap) => {
  const router = useRouter();
  const session = useGetCustomSession();

  const [imageFile, setImageFile] = useState<File | null>();
  const [imageError, setImageError] = useState<string>("");

  const [imageSVG, setImageSVG] = useState<File | null>();
  const [imageSVGError, setImageSVGError] = useState<string>("");

  const formik = useFormik({
    initialValues: {
      code: "",
      title: "",
      description: "",
      type_data: 1,
      type_id: EnumTypeMap.PFD
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Campo requerido"),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });


  const onSubmit = async (formulario: any) => {
    const procedure_id = router.query.procedure + "";
    let formData = formToFormData(formulario);
    formData.append('procedure_id', procedure_id);

    if (imageFile) {
      formData.append('file', imageFile);
    }
    if (imageSVG) {
      formData.append("file_svg", imageSVG);
    }


    saveData(formData);
  }


const resetForm = () => {
  formik.resetForm();
  setImageError("");
  setImageFile(null);
  setImageSVGError("");
  setImageSVG(null);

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
  <Dialog header="Crear Plano PFD's" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>

    <CustomInput
      label="Código"
      name="code"
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      touchedError={formik.errors.code && formik.touched.code}
      errors={formik.errors.code}
    />
    <CustomInput
      label="Título"
      name="title"
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      touchedError={formik.errors.title && formik.touched.title}
      errors={formik.errors.title}
    />
    <CustomInput
      label="Descripción"
      name="description"
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      touchedError={formik.errors.description && formik.touched.description}
      errors={formik.errors.description}
    />
  
    <CustomInputImage label="Imagen" imageFile={imageFile} setImageFile={setImageFile} error={imageError} setError={setImageError}></CustomInputImage>

    <CustomInputImage label="Imagen SVG" imageFile={imageSVG} setImageFile={setImageSVG} error={imageSVGError} setError={setImageSVGError} formatAccept={IMAGE_SVG}></CustomInputImage>
  </Dialog>
)
}

export default ModalCreateMap
