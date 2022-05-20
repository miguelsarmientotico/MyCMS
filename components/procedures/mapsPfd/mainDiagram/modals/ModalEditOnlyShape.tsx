import CustomColorPicker, { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';

import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect } from 'react';
import { REGEX_COLOR_HEXADECIMAL } from 'types/ConstantesShape';
import { ShapePfd } from 'types/map/Pfd';
import * as Yup from 'yup'

interface PropsModalEditShape {
  visible: any;
  close: () => void;
  edit: any;
  currentShape: ShapePfd;
}
const ModalEditOnlyShape = ({ visible, close, edit, currentShape }: PropsModalEditShape) => {

  const setFormikValues = () => {
    formik.setValues({
      color_shape: getColorInput(currentShape?.color_shape),
    })
  }

  const formik = useFormik({
    initialValues: {
      color_shape: "FFE100",
    },
    validationSchema: Yup.object({
      color_shape: Yup.string().required("Campo Requerido").matches(
        REGEX_COLOR_HEXADECIMAL,
        "Color Hexadecimal invalido"
      )
    }),
    onSubmit: (values) => {
      let readyShape = {
        color_shape: getColorHex(),
        name: currentShape?.item_shape,
      }
      edit(currentShape.id, readyShape);
    }
  })

  const getColorHex = () => {
    let color = formik.values.color_shape;
    if (color && color.indexOf("#") == -1) {
      return `#${color}`
    }
    return color;
  }
  const getColorInput = (colorShape: any) => {
    let color = colorShape;
    if (color && color.indexOf("#") == 0) {
      color = color.substring(1);
    }
    return color;
  }

  const resetForm = () => {
    formik.resetForm();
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
      <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
      <Button label="Guardar" icon="pi pi-save" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );
  return (
    <Dialog
      header={<div className='font-bold'>Editar: {currentShape?.item_shape}</div>}
      visible={visible}
      footer={footer}
      style={{ width: '450px' }}
      onHide={close}
      draggable={false}
    >
      <CustomColorPickerInput
        name={"color_shape"}
        label="Seleccione Color de las formas"
        value={formik.values.color_shape}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.color_shape && formik.touched.color_shape}
        errors={formik.errors.color_shape}
      />


    </Dialog>
  );
}

export default ModalEditOnlyShape;