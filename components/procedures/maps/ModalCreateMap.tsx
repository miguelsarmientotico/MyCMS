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
import MapActions from "./actions/MapActions";

interface PropsModalCreateMap {
  visible: boolean;
  close: () => void;
  saveData: any;
  createAction: any;
  editAction: any;
  deleteAction: any
}
const ModalCreateMap = ({ visible, close, saveData, createAction, editAction, deleteAction }: PropsModalCreateMap) => {
  const router = useRouter();
  const session = useGetCustomSession();
  const [mapTypes, setMapTypes] = useState<any[]>([]);
  const [imageFile, setImageFile] = useState<File | null>();
  const [imageError, setImageError] = useState<string>("");

  const [imageSVG, setImageSVG] = useState<File | null>();
  const [imageSVGError, setImageSVGError] = useState<string>("");

  const [actions, setActions] = useState<any>([]);

  const formik = useFormik({
    initialValues: {
      code: "",
      title: "",
      description: "",
      type_data: 1,
      type_id: ""
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Campo requerido"),
      type_id: Yup.string().required("Seleccione un Tipo")
    }),
    onSubmit: (valores) => onSubmit(valores)
  });


  const onSubmit = async (formulario: any) => {
    if (imageFile) {
      const procedure_id = router.query.procedure + "";
      let formData = formToFormData(formulario);
      formData.append('procedure_id', procedure_id);
      formData.append('file', imageFile);
      if (imageSVG) {
        formData.append("file_svg", imageSVG);
      }
      console.log("IDS: ", actions.map((action: any) => action.id));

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
    setImageSVGError("");
    setImageSVG(null);
    setActions([]);
  }
  const getOptionsMapTypes = async () => {
    const res = await getMapTypes(session?.accessToken);
    const payloadLevelData = await res.data;
    setMapTypes(payloadLevelData.data);
  }

  useEffect(() => {
    resetForm();
    if (visible) {
      getOptionsMapTypes();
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
    <Dialog header="Crear Plano" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>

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
      <MapActions create={createAction} edit={editAction} deleteById={deleteAction} actions={actions} setActions={setActions} ></MapActions>


      <CustomInputImage label="Imagen" imageFile={imageFile} setImageFile={setImageFile} error={imageError} setError={setImageError}></CustomInputImage>

      <CustomInputImage label="Imagen SVG" imageFile={imageSVG} setImageFile={setImageSVG} error={imageSVGError} setError={setImageSVGError} formatAccept={IMAGE_SVG}></CustomInputImage>
    </Dialog>
  )
}

export default ModalCreateMap
