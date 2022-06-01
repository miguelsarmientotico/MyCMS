import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import CustomInputImageEdit from "components/evaluations/admin/forms/CustomInputImageEdit";
import CustomTextHtml from "components/evaluations/admin/forms/CustomTextHtml";
import { HTML_EDITOR_EQUIPMENT } from "types/ConstantesShape";
import { formToFormData } from "api/FetchData/Utils";
import { EquipmentPart } from "types/equipment/EquipmentPart";

interface PropsModalEditEquipmentPart {
  equipment: EquipmentPart;
  visible: boolean;
  editData: (data: FormData) => void;
  close: () => void
}
const ModalEditEquipmentPart = ({ equipment, visible, editData, close }: PropsModalEditEquipmentPart) => {


  const formik = useFormik({
    initialValues: {
      name: "",
      name_english: "",
      code: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido").nullable(),
      name_english: Yup.string().required("Campo requerido").nullable(),
      code: Yup.string().required("Campo requerido").nullable(),
    }),
    onSubmit: (formulario) => {
      actualizarData(formulario);
    }
  })

  const [description_1, setDescription_1] = useState<any>("");
  const [description_2, setDescription_2] = useState<any>("");



  const updateEquipmentHandler = async (formulario: any) => {
    let fullData = formToFormData(formulario);


    if (description_1 != '')
      fullData.append("description_1", description_1);
    if (description_2 != null)
      fullData.append("description_2", description_2);
 
    editData(fullData);

    //const requestUpdate = await updateEquipoInteractivo(equipment.id, fullData, session.accessToken);
    //console.log(requestUpdate);

  }

  const actualizarData = async (formulario: any) => {
    updateEquipmentHandler(formulario);
  }


  const resetForm = () => {
    formik.resetForm();
    setDescription_1("");
    setDescription_2("");

  }

  const setFormValues = () => {


    formik.setValues({
      name: equipment.name,
      name_english: equipment.name_english,
      code: equipment.code,
    });
  
    setDescription_1(equipment.description_1)
    setDescription_2(equipment.description_2)

  }

  const getMain = () => {
    if (equipment.main) {
      return {
        src: equipment.main,
        name: "",
      };
    }
    return null;
  }

  const getCover = () => {
    if (equipment.cover) {
      return {
        src: equipment.cover,
        name: "",
      };
    }
    return null;
  }


  useEffect(() => {
    if (visible) {
      setFormValues();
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
    <Dialog header="Editar Parte de un Equipo" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>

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

export default ModalEditEquipmentPart
