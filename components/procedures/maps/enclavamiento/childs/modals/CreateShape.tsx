import CustomColorPicker, { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomSelectMultiple from 'components/evaluations/admin/forms/CustomSelectMultiple';
import CustomSelectMultipleColor from 'components/evaluations/admin/forms/CustomSelectMultipleColor';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react'
import { TYPE_VOID_SHAPE } from 'types/ConstantesShape';
import * as Yup from 'yup'

interface PropsCreateShape {
  displayCreateShape: any;
  setDisplayCreateShape: any;
  currentShape: any;
  map: any;
  save: any;
  shapes: any
}

const CreateShape = ({ displayCreateShape, setDisplayCreateShape, currentShape, map, save, shapes }: PropsCreateShape) => {
  const formik = useFormik({
    initialValues: {
      item_shape: "",
      color_shape: "B80000",
    },
    validationSchema: Yup.object({
      item_shape: Yup.string().required("Ingrese el identificador"),
    }),
    onSubmit: (values) => {
      console.log(values)

      if (parentShapes.length > 0) {
        let readyShape = {
          id: "",
          coordinates_shape: currentShape,
          color_shape: getColorHex(),
          item_shape: formik.values.item_shape,
          name: formik.values.item_shape,
          tag: formik.values.item_shape,
          type_shape: TYPE_VOID_SHAPE,
          shapes_parents: parentShapes
        }
        setError("");
        save(readyShape);
      } else {
        setError("Seleccione al menos un item");
      }

    }
  })

  const [parentShapes, setParentShapes] = useState<any>([]);
  const [error, setError] = useState("");


  const onChange = (values: any) => {
    if (values.length > 0) {
      setError("");
    }
    setParentShapes([...values]);
  }

  useEffect(() => {
    if (displayCreateShape) {
      resetForm();
    }

  }, [displayCreateShape]);


  const getColorHex = () => {
    let color = formik.values.color_shape;
    if (color && color.indexOf("#") == -1) {
      return `#${color}`
    }
    return color;
  }

  const resetForm = () => {
    formik.resetForm();
    setParentShapes([]);
    setError("");
  }


  const footer = (
    <React.Fragment>
      <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={() => {
        formik.resetForm();
        setDisplayCreateShape(false);
      }} />
      <Button label="Agregar" icon="pi pi-save" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );

  return (
    <div>
      <Dialog draggable={false} header="Crear" visible={displayCreateShape} footer={footer} style={{ width: '60vw' }} onHide={() => setDisplayCreateShape(false)}>
        
        <div>
          <CustomSelectMultipleColor
            options={shapes}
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
    </div>
  )
}

export default CreateShape