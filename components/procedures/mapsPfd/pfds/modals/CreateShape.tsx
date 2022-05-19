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
import { ShapeAlarmStore } from 'types/map/MapShape';
import * as Yup from 'yup'


interface PropsCreateShape {
  visible: boolean;
  close: any;
  save: (shape: ShapeAlarmStore)=> void;
}
const CreateShape = ({ visible, close, save}: PropsCreateShape) => {

  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      item_shape: "",
      color_shape: "FFE100",
      tag: "",
      instrument_shape: "",
      description: "",
      cause_shape: "",
      solution_shape: "",
    },
    validationSchema: Yup.object({
      item_shape: Yup.string().required("Campo Requerido"),
      tag: Yup.string().required("Campo requerido"),
      color_shape: Yup.string().required("Campo Requerido").matches(
        REGEX_COLOR_HEXADECIMAL,
        "Color Hexadecimal invalido"
      )
    }),
    onSubmit: (values) => {
      console.log(values)
      let map_id = router.query.map;
      let readyShape = {
        color_shape: getColorHex(),
        item_shape: formik.values.item_shape,
        name: formik.values.item_shape,
        tag: formik.values.tag,
        description: formik.values.description,
        cause_shape: formik.values.cause_shape,
        solution_shape: formik.values.solution_shape,
        instrument_shape: formik.values.instrument_shape,
        map_id: map_id,
        type_shape: TYPE_INFORMATION_SHAPE
      }
      save(readyShape);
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
  const handleChangeCausas = (text: any) => {
    formik.values.cause_shape = text;
  }
  const handleChangeSolution = (text: any) => {
    formik.values.solution_shape = text;
  }
  const handleChangeInstruments = (text: any) => {
    formik.values.instrument_shape = text;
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


  

  return (
    <div>
      <Dialog draggable={false} header="Crear" visible={visible} footer={footer} style={{ width: '60vw' }} onHide={close}>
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
          label="Tag"
          name="tag"
          value={formik.values.tag}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.tag && formik.touched.tag}
          errors={formik.errors.tag}
        />

        <div className='w-full'>
          <CustomTextHtml label="Instrumentos" onChange={handleChangeInstruments} errors={formik.errors.instrument_shape} value={formik.values.instrument_shape} items={HTML_EDITOR_INFORMATION_SHAPE}></CustomTextHtml>
        </div>
        <div className='w-full'>
          <CustomTextHtml label="Descripción" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description} items={HTML_EDITOR_INFORMATION_SHAPE}></CustomTextHtml>
        </div>
        <div className='w-full'>
          <CustomTextHtml label="Causas" onChange={handleChangeCausas} errors={formik.errors.cause_shape} value={formik.values.cause_shape} items={HTML_EDITOR_INFORMATION_SHAPE}></CustomTextHtml>
        </div>
        <div className='w-full'>
          <CustomTextHtml label="Solución" onChange={handleChangeSolution} errors={formik.errors.solution_shape} value={formik.values.solution_shape} items={HTML_EDITOR_INFORMATION_SHAPE}></CustomTextHtml>
        </div>
      </Dialog>
    </div>
  )
}

export default CreateShape