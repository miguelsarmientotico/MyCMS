import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { getMapTypes } from "api/FetchData/procedures/MapService";
import { useGetCustomSession } from "hooks/useCustomSession";
import CustomDropdown from "components/evaluations/admin/forms/CustomDropdown";
import CustomInputImageEdit from "components/evaluations/admin/forms/CustomInputImageEdit";
import { formToFormData } from "api/FetchData/Utils";
import { useRouter } from "next/router";
import { IMAGE_SVG } from "components/evaluations/admin/forms/CustomInputImage";
import { EnumTypeMap } from "types/map/Map";

interface PropsModalEditMap {
  map: any;
  visible: boolean;
  close: () => void;
  editData: any;
}

const ModalEditMap = ({ map, visible, editData, close }: PropsModalEditMap) => {

  const [imageFile, setImageFile] = useState<File | null>();
  const [imageError, setImageError] = useState<string>("");
  const [imageSVG, setImageSVG] = useState<File | null>();
  const [imageSVGError, setImageSVGError] = useState<string>("");

  const [imageUrl, setImageUrl] = useState<any>(null);
  const [imageSVGUrl, setImageSVGUrl] = useState<any>(null);

  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      code: "",
      title: "",
      description: "",
      type_data: 1,
      type_id: EnumTypeMap.PFD,
      procedure_id: ""
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Campo requerido"),
      type_id: Yup.string().required("Seleccione un Tipo")
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
  
    let formData = formToFormData(formulario);

    if (imageFile) {
      formData.append('file', imageFile);
    }
    if (imageSVG) {
      formData.append("file_svg", imageSVG);
    }
    editData(map.id, formData);
  }

  const resetForm = () => {
    formik.resetForm();
    setImageError("");
    setImageFile(null);
    setImageUrl(null);

    setImageSVGError("");
    setImageSVG(null);
    setImageSVGUrl(null);
  }

  const setFormImageCurrent = () => {
    if (map.image_url) {
      setImageUrl({
        src: map.image_url,
        name: map.tag,
      });
    }
  }
  const setFormImageSVGCurrent = () => {
    if (map.imagesvg_url) {
      setImageSVGUrl({
        src: map.imagesvg_url,
        name: "",
      });
    }
  }
  const setFormikValues = () => {
    let dataMapeada = {
      code: map.code,
      title: map.title,
      description: map.description,
      type_data: map.type_data,
      type_id: map.type_id,
      procedure_id: map.procedure_id
    };
    formik.setValues(dataMapeada);
    setFormImageCurrent();
    setFormImageSVGCurrent();

  }
  useEffect(() => {
    if (visible) {
      setFormikValues();
    } else {
      resetForm();
    }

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
    <Dialog header="Editar Plano PFD's" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
      <CustomInput
        label="Código"
        name="code"
        value={formik.values.code}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.code && formik.touched.code}
        errors={formik.errors.code}
      />
      <CustomInput
        label="Título"
        name="title"
        value={formik.values.title}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.title && formik.touched.title}
        errors={formik.errors.title}
      />
      <CustomInput
        label="Descripción"
        name="description"
        value={formik.values.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.description && formik.touched.description}
        errors={formik.errors.description}
      />
     
      <CustomInputImageEdit label="Imagen" imageFile={imageFile} setImageFile={setImageFile} error={imageError} setError={setImageError} imageUrl={imageUrl} setImageUrl={setImageUrl} />
      <CustomInputImageEdit label="Imagen SVG" imageFile={imageSVG} setImageFile={setImageSVG} error={imageSVGError} setError={setImageSVGError} imageUrl={imageSVGUrl} setImageUrl={setImageSVGUrl} formatAccept={IMAGE_SVG} />
    </Dialog>
  )
}

export default ModalEditMap
