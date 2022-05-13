import { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomInputArea from 'components/evaluations/admin/forms/CustomInputArea';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect } from 'react';
import { HTML_EDITOR_INFORMATION_SHAPE } from 'types/ConstantesShape';
import { TypeShapeContent } from 'types/map/MapShape';
import * as Yup from 'yup'

interface PropsModalEditShape {
  visible: boolean;
  close: () => void;
  edit: (id: number, shape: any) => void;
  currentShape: any;
}
const ModalEditShape = ({ visible, close, edit, currentShape }: PropsModalEditShape) => {

  const setFormikValues = () => {
    formik.setValues({
      item_shape: currentShape?.item_shape,
      color_shape: getColorInput(currentShape?.color_shape),
      tag: currentShape?.tag,
      description: currentShape?.description,
      solution_shape: currentShape?.solution_shape
    })
  }

  const formik = useFormik({
    initialValues: {
      item_shape: "",
      color_shape: "#B80000",
      tag: "",
      description: "",
      solution_shape: ""
    },
    validationSchema: Yup.object({
      item_shape: Yup.string().required("Ingrese el identificador"),
      tag: Yup.string().required("Escriba texto"),
    }),
    onSubmit: (values) => {
      let readyShape = {
        ...currentShape,
        color_shape: getColorHex(),
        item_shape: formik.values.item_shape,
        tag: formik.values.tag,
        description: formik.values.description,
        solution_shape: formik.values.solution_shape,
        name: formik.values.item_shape,
        type_shape: TypeShapeContent.INFORMATION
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
  const handleChangeDescription = (text: any) => {
    formik.values.description = text;
  }
  const handleChangeSolution = (text: any) => {
    formik.values.solution_shape = text;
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
      header={<div className='font-bold'>Editar</div>}
      visible={visible}
      footer={footer}
      style={{ width: '60vw' }}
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
        <CustomTextHtml label="Descripción" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description} items={HTML_EDITOR_INFORMATION_SHAPE}></CustomTextHtml>
      </div>
      <div className='w-full'>
        <CustomTextHtml label="Consecuencia" onChange={handleChangeSolution} errors={formik.errors.solution_shape} value={formik.values.solution_shape} items={HTML_EDITOR_INFORMATION_SHAPE}></CustomTextHtml>
      </div>

    </Dialog>
  );
}

export default ModalEditShape;