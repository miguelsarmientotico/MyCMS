import CustomColorPicker, { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomInputArea from 'components/evaluations/admin/forms/CustomInputArea';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect } from 'react';
import { HTML_EDITOR_INFORMATION_SHAPE, REGEX_COLOR_HEXADECIMAL, TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';
import { ShapeAlarm, ShapeAlarmUpdate, TypeShapeContent } from 'types/map/MapShape';
import { ShapePfd, ShapePfdUpdate } from 'types/map/Pfd';
import * as Yup from 'yup'

interface PropsModalEditShape {
  visible: boolean;
  close: () => void;
  edit: (id: number, shape: ShapePfdUpdate, leyend: string | null) => void;
  currentShape: ShapePfd;
}
const ModalEditShape = ({ visible, close, edit, currentShape }: PropsModalEditShape) => {


  const setFormikValues = () => {
    const leyend = getPathPFD();
    if (leyend)
      formik.setValues({
        ...formik.values,
        item_shape: currentShape?.item_shape,
        color_shape: getColorInput(currentShape?.color_shape),
        name: currentShape?.name,
        description: currentShape?.description,
        leyend: leyend
      })
    else
      formik.setValues({
        ...formik.values,
        item_shape: currentShape?.item_shape,
        color_shape: getColorInput(currentShape?.color_shape),
        name: currentShape?.name,
        description: currentShape?.description
      })
  }

  const getPathPFD = () => {
    if (currentShape && currentShape.coordinates_shape) {
      let leyend = currentShape.coordinates_shape.leyend;
      if (leyend) {
        return leyend;
      } else
        return null;
    }
  }

  const formik = useFormik({
    initialValues: {
      item_shape: "",
      color_shape: "FFE100",
      name: "",
      description: "",
      leyend: "",
    },
    validationSchema: Yup.object({
      item_shape: Yup.string().required("Ingrese el identificador"),
      name: Yup.string().required("Campo Requerido"),
      color_shape: Yup.string().required("Campo Requerido").matches(
        REGEX_COLOR_HEXADECIMAL,
        "Color Hexadecimal invalido"
      )
    }),
    onSubmit: (values) => {
      let readyShape = {
        ...currentShape,
        color_shape: getColorHex(),
        item_shape: formik.values.item_shape,
        tag: formik.values.item_shape,
        description: formik.values.description,
        name: formik.values.name,
        type_shape: TypeShapeContent.INFORMATION
      }

      edit(currentShape.id, readyShape, values.leyend);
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
        label="Name"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name && formik.touched.name}
        errors={formik.errors.name}
      />
      {
        getPathPFD() ?
          <CustomInput
            label="Leyenda"
            name="leyend"
            value={formik.values.leyend}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.leyend && formik.touched.leyend}
            errors={formik.errors.leyend}
          /> :
          <div className='w-full'>
            <CustomTextHtml label="Descripción" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description} items={HTML_EDITOR_INFORMATION_SHAPE}></CustomTextHtml>
          </div>
      }
    </Dialog>
  );
}

export default ModalEditShape;