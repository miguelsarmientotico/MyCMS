import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { getMapTypes } from "api/FetchData/procedures/MapService";
import { useGetCustomSession } from "hooks/useCustomSession";
import CustomDropdown from "components/evaluations/admin/forms/CustomDropdown";


const ModalEditMap = ({ map, visible, editData, close }: any) => {
  const session = useGetCustomSession();
  const [mapTypes, setMapTypes] = useState<any[]>([]);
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
    editData(map.id, formulario);
  }

  const resetForm = () => {
    formik.resetForm();
  }
  const getOptionsMapTypes = async () => {
    const res = await getMapTypes(session?.accessToken);
    const payloadLevelData = await res.data;
    setMapTypes(payloadLevelData.data);
  }
  const setFormikValues = () => {
    formik.setValues({ ...map });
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
      <br></br>
      <div className="relative border-2 border-gray-400">
        <button className="AClass px-2 py-1  hover:text-white hover:bg-red-500" >
          <i className="pi pi-times"></i>
        </button>
        <img src={map.image_url} />
      </div>

    </Dialog>
  )
}

export default ModalEditMap
