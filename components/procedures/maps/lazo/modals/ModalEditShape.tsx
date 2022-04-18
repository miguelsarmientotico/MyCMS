import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect } from 'react';
import { GithubPicker } from 'react-color';
import * as Yup from 'yup'

const ModalEditShape = ({ shape, visible, close, editShape}: any) => {

  const formik = useFormik({
    initialValues: {
      id:"",
      item_shape: "",
      color_shape: "#B80000",
      tag: "",
      description: "",
      cause_shape: "",
      solution_shape: ""
    },
    validationSchema: Yup.object({
      item_shape: Yup.string().required("Campo Requerido"),
      tag: Yup.string().required("Campo Requerido"),
    }),
    onSubmit: (values) => {
      let readyShape = {
        id:formik.values.id,
        color_shape: formik.values.color_shape,
        item_shape: formik.values.item_shape,
        tag: formik.values.tag,
        description: formik.values.description,
        cause_shape: formik.values.cause_shape,
        solution_shape: formik.values.solution_shape,
        name: formik.values.item_shape,
      }
      editShape(readyShape);
    }
  })
  const handleChangeDescription = (text: any) => {
    formik.values.description = text;
  }
  const handleChangeCausas = (text: any) => {
    formik.values.cause_shape = text;
  }
  const handleChangeSolution = (text: any) => {
    formik.values.solution_shape = text;
  }


  const resetForm = () => {
    formik.resetForm();
  }
  const setFormikValues = () => {
    formik.setValues({
      id:shape?.id,
      item_shape: shape?.item_shape,
      color_shape: shape?.color_shape,
      tag: shape?.tag,
      description: shape?.description,
      cause_shape: shape?.cause_shape,
      solution_shape: shape?.solution_shape
    })
  }
  useEffect(() => {
    if (visible) {
      setFormikValues()
    
    } else {
      resetForm();
    }

  }, [visible])


  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={close} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );
  return (
    <Dialog
      draggable={false}
      header={<div className='font-bold'>Editar</div>}
      visible={visible}
      footer={footer}
      style={{ width: '60vw' }}
      onHide={close}
    >
      <div className='font-semibold mr-3'>Seleccione el Color del Shape</div>
      <GithubPicker
        triangle={"hide"}
        color={formik.values.color_shape}
        colors={['#B80000', '#DB3E00', '#FCCB00', '#008B02', '#006B76', '#1273DE', '#004DCF']}
        onChange={updateColor => formik.setValues({ ...formik.values, color_shape: updateColor.hex })} />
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
        label="Tag"
        name="tag"
        value={formik.values.tag}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.tag && formik.touched.tag}
        errors={formik.errors.tag}
      />
     
      <div className='w-full'>
        <CustomTextHtml label="Propósito" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description}></CustomTextHtml>
      </div>
      <div className='w-full'> 
        <CustomTextHtml label="Estrategia" onChange={handleChangeCausas} errors={formik.errors.cause_shape} value={formik.values.cause_shape}></CustomTextHtml>
      </div>
      <div className='w-full'>
        <CustomTextHtml label="Control Automático" onChange={handleChangeSolution} errors={formik.errors.solution_shape} value={formik.values.solution_shape}></CustomTextHtml>
      </div>

    </Dialog>
  );
}

export default ModalEditShape;