import CustomColorPicker, { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomSelectMultiple from 'components/evaluations/admin/forms/CustomSelectMultiple';
import CustomSelectMultipleColor from 'components/evaluations/admin/forms/CustomSelectMultipleColor';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { set } from 'nprogress';
import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react';
import { HTML_EDITOR_INFORMATION_SHAPE, TYPE_INFORMATION_SHAPE, TYPE_VOID_SHAPE } from 'types/ConstantesShape';
import * as Yup from 'yup'

interface PropsModalEditShape {
  visible: any;
  setViewModal: any;
  edit: any;
  currentShape: any;
  shapesInfo: any;
}
const ModalEditShape = ({ visible, setViewModal, edit, currentShape, shapesInfo }: PropsModalEditShape) => {
  const [parentShapes, setParentShapes] = useState<any>([]);
  const [error, setError] = useState("");

  const setFormikValues = () => {
    formik.setValues({
      item_shape: currentShape?.item_shape,
      color_shape: getColorInput(currentShape?.color_shape),
    })
    setParentShapes(currentShape.shapes_parents);
  }

  const onParentChange = (e: any) => {
    let selected = [...parentShapes];
    if (e.checked)
      selected.push(e.value);
    else
      selected.splice(selected.indexOf(e.value), 1);
    console.log("Seleccionadro", selected, e);
    setParentShapes(selected);
  }

  const formik = useFormik({
    initialValues: {
      item_shape: "",
      color_shape: "#B80000",
    },
    validationSchema: Yup.object({
      item_shape: Yup.string().required("Ingrese el identificador"),
    }),
    onSubmit: (values) => {

      if (parentShapes.length > 0) {
        let readyShape = {
          ...currentShape,
          color_shape: getColorHex(),
          item_shape: formik.values.item_shape,
          tag: formik.values.item_shape,
          name: formik.values.item_shape,
          type_shape: TYPE_VOID_SHAPE,
          shapes_parents: parentShapes,
        }
        setError("");
        edit(currentShape.id, readyShape);
      } else {
        setError("Seleccione al menos un item");
      }
    }
  })
  const onChange = (values: any) => {
    if (values.length > 0) {
      setError("");
    }
    setParentShapes([...values]);
  }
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
    setError("");
    setParentShapes([]);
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
      <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={() => setViewModal(false)} />
      <Button label="Guardar" icon="pi pi-save" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );
  return (
    <Dialog
      header={<div className='font-bold'>Editar</div>}
      visible={visible}
      footer={footer}
      style={{ width: '60vw' }}
      onHide={() => setViewModal(false)}
      draggable={false}
    >
      <div>
        <CustomSelectMultipleColor
          options={shapesInfo}
          optionLabel={"item_shape"}
          optionValue="id"
          onChange={onChange}
          values={parentShapes}
        ></CustomSelectMultipleColor>
        {error && <small className="p-error p-d-block">{error}</small>}
      </div>
      <CustomColorPickerInput
        name={"color_shape"}
        label="Seleccione Color de la forma"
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


    </Dialog>
  );
}

export default ModalEditShape;