import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useGetCustomSession } from "hooks/useCustomSession";
import { useRouter } from "next/router";
import { formToFormData } from "api/FetchData/Utils";
import CustomTextHtml from "components/evaluations/admin/forms/CustomTextHtml";
import CustomInputImage from "components/evaluations/admin/forms/CustomInputImage";
import { HTML_EDITOR_EQUIPMENT, HTML_EDITOR_INFORMATION_SHAPE } from "types/ConstantesShape";

interface PropsModalCreateEquipmentPart {
  visible: boolean;
  close: ()=>void;
  createData: (data: FormData ) => void;
}
const ModalCreateEquipmentPart = ({ visible, close, createData }: PropsModalCreateEquipmentPart) => {
  const router = useRouter();

  const [description_1, setDescription_1] = useState<any>("");
  const [description_2, setDescription_2] = useState<any>("");

  const initialValues = {
    code: "",
    name: "",
    name_english: "",
  };

  const formik = useFormik({
    initialValues: { ...initialValues },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido"),
      name_english: Yup.string().required("Campo requerido"),
      code: Yup.string().required("Campo requerido"),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    const parent_id = router.query.equipo;
    let data = { ...formulario, parent_id, description_1, description_2 };

    const dataForm = formToFormData(data);
    createData(dataForm);
  }

  const resetForm = () => {
    formik.resetForm();
    setDescription_1("");
    setDescription_2("");
  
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
    <Dialog header="Crear Parte de un Equipo " draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
     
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
        label="Nombre"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name && formik.touched.name}
        errors={formik.errors.name}
       
      />
      <CustomInput
        label="Nombre en Ingles"
        name="name_english"
        value={formik.values.name_english}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name_english && formik.touched.name_english}
        errors={formik.errors.name_english}
       
      />
     
      <div className='mt-2'>
        <CustomTextHtml
          label="Descripcion Primaria del Equipo"
          value={description_1}
          onChange={(text: any) => setDescription_1(text)}
          items={HTML_EDITOR_EQUIPMENT}
        />
      </div>
      <div className='mt-1'>
        <CustomTextHtml
          label="Descripcion Secundaria del Equipo"
          value={description_2}
          onChange={(text: any) => setDescription_2(text)}
          items={HTML_EDITOR_EQUIPMENT}
        />
      </div>

    </Dialog>
  )
}

export default ModalCreateEquipmentPart
