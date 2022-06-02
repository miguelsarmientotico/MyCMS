import CustomColorPicker, { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomInputArea from 'components/evaluations/admin/forms/CustomInputArea';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect } from 'react'
import { HTML_EDITOR_INFORMATION_SHAPE, REGEX_COLOR_HEXADECIMAL, TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';
import { ShapeAlarmStore, TypeShapeContent } from 'types/map/MapShape';
import { ShapePfdStore } from 'types/map/Pfd';
import * as Yup from 'yup'


interface PropsCreateShape {
  visible: boolean;
  close: any;
  save: (shape: ShapePfdStore, leyend: string) => void;
  coordinates: any,
  setCoordinates: any
}
const CreateShape = ({ visible, close, save, coordinates, setCoordinates }: PropsCreateShape) => {

  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      item_shape: "",
      color_shape: "FFE100",
      name: "",
      description: "",
      leyend: ""
    },
    validationSchema: Yup.object({
      item_shape: Yup.string().required("Campo Requerido"),
      name: Yup.string().required("Campo requerido"),
      color_shape: Yup.string().required("Campo Requerido").matches(
        REGEX_COLOR_HEXADECIMAL,
        "Color Hexadecimal invalido"
      )
    }),
    onSubmit: (values) => {
      console.log(values)
      let map_id = parseInt(router.query.map + "");
      let readyShape = {
        color_shape: getColorHex(),
        item_shape: formik.values.item_shape,
        tag: formik.values.item_shape,
        name: formik.values.name,
        description: formik.values.description,
        map_id: map_id,
        type_shape: TypeShapeContent.INFORMATION
      }
      save(readyShape, values.leyend);
    }
  })

  useEffect(() => {
    if (visible) {
      resetForm();
    }

  }, [visible]);



  const getColorHex = () => {
    let color = formik.values.color_shape;
    if (color && color.indexOf("#") == -1) {
      return `#${color}`
    }
    return color;
  }
  const handleChangeDescription = (text: any) => {
    formik.values.description = text;
  }

  const resetForm = () => {
    formik.resetForm();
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

  useEffect(() => {
  }, [coordinates])


  return (
    <div>
      <Dialog draggable={false} header="Crear" visible={visible} footer={footer} style={{ width: '60vw' }} onHide={close}>
        {
          coordinates?.leyend ?
            <>
              <CustomColorPickerInput
                name={"color_shape"}
                label="Seleccione Color de las formas"
                value={formik.values.color_shape}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                touchedError={formik.errors.color_shape && formik.touched.color_shape}
                errors={formik.errors.color_shape}
              />
              <CustomInputArea
                label="Nombre"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                touchedError={formik.errors.name && formik.touched.name}
                errors={formik.errors.name}
              />
              <CustomInput
                label="Item"
                name="item_shape"
                value={formik.values.item_shape}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                touchedError={formik.errors.item_shape && formik.touched.item_shape}
                errors={formik.errors.item_shape}
              />
              <CustomInput
                label="Leyenda"
                name="leyend"
                value={formik.values.leyend}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                touchedError={formik.errors.leyend && formik.touched.leyend}
                errors={formik.errors.leyend}
              />
            </> :
            <>
              <CustomColorPickerInput
                name={"color_shape"}
                label="Seleccione Color de las formas"
                value={formik.values.color_shape}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                touchedError={formik.errors.color_shape && formik.touched.color_shape}
                errors={formik.errors.color_shape}
              />
              <CustomInput
                label="Item"
                name="item_shape"
                value={formik.values.item_shape}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                touchedError={formik.errors.item_shape && formik.touched.item_shape}
                errors={formik.errors.item_shape}
              />
              <CustomInputArea
                label="Nombre"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                touchedError={formik.errors.name && formik.touched.name}
                errors={formik.errors.name}
              />


              <div className='w-full'>
                <CustomTextHtml label="Descripción" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description} items={HTML_EDITOR_INFORMATION_SHAPE}></CustomTextHtml>
              </div>
            </>
        }


      </Dialog>
    </div>
  )
}

export default CreateShape