import CustomColorPicker, { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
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
  const onParentChange = (e: any) => {
    let selected = [...parentShapes];
    if (e.checked)
      selected.push(e.value);
    else
      selected.splice(selected.indexOf(e.value), 1);
    console.log("Seleccionadro", selected, e);
    setParentShapes(selected);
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

        <CustomColorPicker name={"color_shape"} label="Seleccione Color de las formas" value={formik.values.color_shape} onChange={formik.handleChange} />
        <CustomInput
          label="Item"
          name="item_shape"
          value={formik.values.item_shape}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.item_shape && formik.touched.item_shape}
          errors={formik.errors.item_shape}
        />
        <div className="p-field">
          <label className="my-1 block">Seleccionar formas padre</label>
          {error && <small className="p-error p-d-block">{error}</small>}
          <div className='ml-2'>
            {shapes?.map((item: any) => {
              return <div className="my-1">
                <Checkbox inputId={`cb1${item?.id}`} value={item?.id} onChange={(e) => {
                  onParentChange(e);
                }} className='mb-0.5 mr-1.5' checked={parentShapes.indexOf(item.id) !== -1}></Checkbox><label htmlFor={`cb1${item.id}`}>{item?.item_shape}</label>
              </div>
            })}
          </div>
        </div>
      </Dialog>
    </div>
  )
}

export default CreateShape