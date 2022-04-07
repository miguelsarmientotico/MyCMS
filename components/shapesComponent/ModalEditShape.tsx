import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React from 'react';
import { GithubPicker } from 'react-color';
import * as Yup from 'yup'

const ModalEditShape = ({ visible, setViewModal, shapeSelected }: any) => {

  const formik = useFormik({
    initialValues: {
      item: "",
      color: "#B80000",
      tag: "",
      description: "",
      instruments_shape: "",
      causes_shape: "",
      solution_shape: ""
    },
    validationSchema: Yup.object({
      item: Yup.string().required("Ingrese el identificador"),
      tag: Yup.string().required("Escriba texto"),
    }),
    onSubmit: (values) => {
      let readyShape = {
        id: Date.now(),
        color: formik.values.color,
        item: formik.values.item,
        tag: formik.values.item,
        description: formik.values.description,
        causes_shape: formik.values.causes_shape,
        solution_shape: formik.values.solution_shape
      }
      // setShapes([...shapes, readyShape]);
      formik.resetForm();
      setViewModal(false);
    }
  })

  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={() => setViewModal(false)} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" />
    </React.Fragment>
  );
  return (
    <Dialog
      closable={false}
      header={<div className='font-bold'>Editar</div>}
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
      {/* <ColorPicker format="hex" value={colorPick} onChange={(e) => setColorPick(e.value)} /> */}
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
      <div className='w-full font-medium'>
        <CustomTextHtml label="Descripción" ></CustomTextHtml>
      </div>
      <div className='w-full font-medium'>
        <CustomTextHtml label="Causas" ></CustomTextHtml>
      </div>
      <div className='w-full font-medium'>
        <CustomTextHtml label="Solución" ></CustomTextHtml>
      </div>

    </Dialog>
  );
}

export default ModalEditShape;