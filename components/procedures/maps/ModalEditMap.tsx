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

interface PropsModalEditMap {
  map: any;
  visible: boolean;
  close: () => void;
  editData: any;
}

const ModalEditMap = ({ map, visible, editData, close }: any) => {
  const session = useGetCustomSession();
  const [mapTypes, setMapTypes] = useState<any[]>([]);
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
      type_id: "",
      procedure_id: ""
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Campo requerido"),
      type_id: Yup.string().required("Seleccione un Tipo")
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    console.log("FORMULARIO", formulario);
    // Existe una imagen
    if (imageFile || imageUrl) {
      const procedure_id = router.query.procedure + "";
      let formData = formToFormData(formulario);
      formData.append('procedure_id', procedure_id);
      if (imageFile) {
        formData.append('file', imageFile);
      }
      if (imageSVG) {
        formData.append("file_svg", imageSVG);
      }
      editData(map.id, formData);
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

    setImageSVGError("");
    setImageSVG(null);
    setImageSVGUrl(null);
  }

  const getOptionsMapTypes = async () => {
    const res = await getMapTypes(session?.accessToken);
    const payloadLevelData = await res.data;
    setMapTypes(payloadLevelData.data);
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
      getOptionsMapTypes();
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
    <Dialog header="Editar Plano" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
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
      <CustomDropdown
        label="Tipo"
        name="type_id"
        placeholder="Selecciona el Tipo"
        options={mapTypes}
        value={formik.values.type_id}
        optionLabel="title"
        optionValue="id"
        onChange={formik.handleChange}
        touchedError={formik.errors.type_id && formik.touched.type_id}
        errors={formik.errors.type_id}
      />
      <CustomInputImageEdit label="Imagen" imageFile={imageFile} setImageFile={setImageFile} error={imageError} setError={setImageError} imageUrl={imageUrl} setImageUrl={setImageUrl} />
      <CustomInputImageEdit label="Imagen SVG" imageFile={imageSVG} setImageFile={setImageSVG} error={imageSVGError} setError={setImageSVGError} imageUrl={imageSVGUrl} setImageUrl={setImageSVGUrl} formatAccept={IMAGE_SVG} />
    </Dialog>
  )
}

export default ModalEditMap
