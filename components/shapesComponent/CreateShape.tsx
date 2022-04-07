import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Dialog } from 'primereact/dialog';
import React from 'react'
import { GithubPicker } from 'react-color'
import { Shape } from 'types/ShapeType';
import * as Yup from 'yup'

const CreateShape = ({ shapes, setShapes, displayCreateShape, setDisplayCreateShape, currentShape, map }: any) => {
  const formik = useFormik({
    initialValues: {
      item: "",
      color: "#B80000",
      tag: "",
      description: "",
      instruments_shape: "",
      causes_shape: "",
      solution_shape: "",
      instrument_shape: ""
    },
    validationSchema: Yup.object({
      item: Yup.string().required("Ingrese el identificador"),
      tag: Yup.string().required("Escriba texto"),
    }),
    onSubmit: (values) => {
      let readyShape = {
        id: Date.now(),
        coordinates_shape: currentShape,
        color_shape: formik.values.color,
        item_shape: formik.values.item,
        tag: formik.values.tag,
        description: formik.values.description,
        cause_shape: formik.values.causes_shape,
        solution_shape: formik.values.solution_shape,
        instrument_shape: formik.values.instrument_shape,
        status: 0,
        map_id: map
      }
      console.log("ready", readyShape)
      setShapes([...shapes, readyShape]);
      formik.resetForm();
      setDisplayCreateShape(false);
    }
  })

  const handleChangeDescription = (text: any) => {
    formik.values.description = text;
  }
  const handleChangeCausas = (text: any) => {
    formik.values.causes_shape = text;
  }
  const handleChangeSolution = (text: any) => {
    formik.values.solution_shape = text;
  }
  const handleChangeInstruments = (text: any) => {
    formik.values.instrument_shape = text;
  }

  const FooterModal = (
    <div className='space-y-3 mb-16'>
      <div className='flex space-y-5'>
      </div>
      <div className='flex m-3 p-3 absolute bottom-0 right-0'>
        <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2'
          onClick={() => { formik.handleSubmit() }} >
          Agregar
        </button>
        <div className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2 cursor-pointer'
          onClick={() => {
            formik.resetForm();
            setDisplayCreateShape(false);
          }}>Cancelar</div>
      </div>
    </div>
  )

  return (
    <div>
      <Dialog header={<div className='font-bold'>Crear</div>} visible={displayCreateShape} footer={FooterModal} style={{ width: '60vw' }} onHide={() => setDisplayCreateShape(false)}>

        <div className='flex flex-col space-y-6'>
          <div className='mr-3'>Seleccione el Color del Shape</div>
          <GithubPicker
            triangle={"hide"}
            color={formik.values.color}
            colors={['#B80000', '#DB3E00', '#FCCB00', '#008B02', '#006B76', '#1273DE', '#004DCF']}
            onChange={updateColor => formik.setValues({ ...formik.values, color: updateColor.hex })} />
          <CustomInput
            label="Item"
            name="item"
            value={formik.values.item}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.item && formik.touched.item}
            errors={formik.errors.item}
          />
          <CustomInput
            label="Tag"
            name="tag"
            value={formik.values.tag}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.tag && formik.touched.tag}
            errors={formik.errors.tag}
          />
          <div className='w-full'>
            <CustomTextHtml label="Instrumentos" onChange={handleChangeInstruments} errors={formik.errors.instrument_shape} value={formik.values.instrument_shape}></CustomTextHtml>
          </div>
          <div className='w-full'>
            <CustomTextHtml label="Descripción" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description}></CustomTextHtml>
          </div>
          <div className='w-full'>
            <CustomTextHtml label="Causas" onChange={handleChangeCausas} errors={formik.errors.causes_shape} value={formik.values.causes_shape}></CustomTextHtml>
          </div>
          <div className='w-full'>
            <CustomTextHtml label="Solución" onChange={handleChangeSolution} errors={formik.errors.solution_shape} value={formik.values.solution_shape}></CustomTextHtml>
          </div>
        </div>

      </Dialog>
    </div>
  )
}

export default CreateShape