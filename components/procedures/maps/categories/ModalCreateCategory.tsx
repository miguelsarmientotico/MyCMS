import { getShapesFromMap } from 'api/FetchData/procedures/CategoriesService';
import { HeaderModal } from 'components/elements/modals/ComponentsModal';
import CustomColorPicker, { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomSelect from 'components/evaluations/admin/forms/CustomSelect';
import CustomSelectMultiple from 'components/evaluations/admin/forms/CustomSelectMultiple';
import CustomSelectMultipleColor from 'components/evaluations/admin/forms/CustomSelectMultipleColor';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react'
import { TYPE_VOID_SHAPE } from 'types/ConstantesShape';
import { CategoryStore } from 'types/map/MapCategory';
import * as Yup from 'yup'

interface PropsModalCreateCategory {
  visible: boolean;
  close: ()=>void;
  create: (shape: CategoryStore) => void;
  map: any;
}

const ModalCreateCategory = ({ visible, close, create, map }: PropsModalCreateCategory) => {
  const formik = useFormik({
    initialValues: {
      code: "",
      name: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo Requerido"),
    }),
    onSubmit: (values) => {
      console.log(values)

      if (shapes.length > 0) {
        let readyShape = {
          name: values.name,
          code: values.code,
          shapes_ids: shapes
        }
        setError("");
        create(readyShape);
        console.log("CREATE ", readyShape);
      } else {
        setError("Seleccione al menos un item");
      }

    }
  })
  const session = useGetCustomSession();
  const [shapes, setShapes] = useState<any>([]);
  const [shapesOptions, setShapesOptions] = useState<any>([]);
  const [error, setError] = useState("");


  const onChange = (values: any) => {
    if (values.length > 0) {
      setError("");
    }
    setShapes([...values]);
  }

  const setValues = async () => {
    const shapes = await getShapesFromMap(map?.id, session?.accessToken);
    setShapesOptions(shapes);
  }
  useEffect(() => {
    if (visible) {
      resetForm();
      setValues();
    }

  }, [visible]);


  const resetForm = () => {
    formik.resetForm();
    setShapes([]);
    setError("");
  }


  const footer = (
    <React.Fragment>
      <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={() => {
        formik.resetForm();
        close();
      }} />
      <Button label="Agregar" icon="pi pi-save" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );


  return (
    <div>
      <Dialog draggable={false} header={"Crear Categoria"} visible={visible} footer={footer}
        breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} onHide={close}>

        <div className='text-sm text-pantone-325 font-semibold uppercase'><span className=''>Plano:</span> {map?.title}</div>

        <div>
          <CustomSelectMultiple
            label='Seleccionar Shapes'
            options={shapesOptions}
            optionLabel={"item_shape"}
            optionValue="id"
            onChange={onChange}
            values={shapes}
            maxMenuHeight={150}
          />
          {error && <small className="p-error p-d-block">{error}</small>}
        </div>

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




      </Dialog>
    </div>
  )
}

export default ModalCreateCategory