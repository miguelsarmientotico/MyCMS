import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect } from 'react';
import { GithubPicker } from 'react-color';
import * as Yup from 'yup'

const ModalEditShape = ({ visible, setViewModal, shapeSelected, shapes, setShapes, setShapeSelected }: any) => {
  useEffect(() => {
    formik.setValues({
      ...formik.values,
      item_shape: shapeSelected?.item_shape,
      color: shapeSelected?.color,
      tag: shapeSelected?.tag,
      description: shapeSelected?.description,
      instrument_shape: shapeSelected?.instrument_shape,
      cause_shape: shapeSelected?.cause_shape,
      solution_shape: shapeSelected?.solution_shape
    })
  }, [shapeSelected, shapes])


  const formik = useFormik({
    initialValues: {
      item_shape: "",
      color: "#B80000",
      tag: "",
      description: "",
      instrument_shape: "",
      cause_shape: "",
      solution_shape: ""
    },
    validationSchema: Yup.object({
      item_shape: Yup.string().required("Ingrese el identificador"),
      tag: Yup.string().required("Escriba texto"),
    }),
    onSubmit: (values) => {
      let readyShape = {
        ...shapeSelected,
        color: formik.values.color,
        item_shape: formik.values.item_shape,
        tag: formik.values.tag,
        description: formik.values.description,
        instrument_shape: formik.values.instrument_shape,
        cause_shape: formik.values.cause_shape,
        solution_shape: formik.values.solution_shape,
        name: formik.values.item_shape,
      }

      const newArray = shapes.map((sItem: any) => {
        if (shapeSelected.id == sItem.id) {
          return readyShape
        }
        return sItem;
      })
      setShapeSelected(readyShape);
      setShapes(newArray);
      // setShapes([...shapes, readyShape]);
      formik.resetForm();
      setViewModal(false);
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
  const handleChangeInstruments = (text: any) => {
    formik.values.instrument_shape = text;
  }

  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={() => setViewModal(false)} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );
  return (
    <Dialog
      closable={false}
      header={<div className='font-bold'>ALARMAS - Editar Shape</div>}
      visible={visible}
      footer={footer}
      style={{ width: '60vw' }}
      onHide={() => setViewModal(false)}
    >
      <div className='font-semibold mr-3'>Seleccione el Color del Shape</div>
      <GithubPicker
        triangle={"hide"}
        color={formik.values.color}
        colors={['#B80000', '#DB3E00', '#FCCB00', '#008B02', '#006B76', '#1273DE', '#004DCF']}
        onChange={updateColor => formik.setValues({ ...formik.values, color: updateColor.hex })} />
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
        <CustomTextHtml label="Instrumentos" onChange={handleChangeInstruments} errors={formik.errors.instrument_shape} value={formik.values.instrument_shape}></CustomTextHtml>
      </div>
      <div className='w-full'>
        <CustomTextHtml label="Descripción" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description}></CustomTextHtml>
      </div>
      <div className='w-full'>
        <CustomTextHtml label="Causas" onChange={handleChangeCausas} errors={formik.errors.cause_shape} value={formik.values.cause_shape}></CustomTextHtml>
      </div>
      <div className='w-full'>
        <CustomTextHtml label="Solución" onChange={handleChangeSolution} errors={formik.errors.solution_shape} value={formik.values.solution_shape}></CustomTextHtml>
      </div>

    </Dialog>
  );
}

export default ModalEditShape;