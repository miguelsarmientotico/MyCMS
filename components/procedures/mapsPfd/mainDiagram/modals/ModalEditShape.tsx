import { HeaderModal } from 'components/elements/modals/ComponentsModal';
import CustomColorPicker, { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect } from 'react';
import { HTML_EDITOR_INFORMATION_SHAPE, REGEX_COLOR_HEXADECIMAL, TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';

import { DiagramaMainPfdUpdate, EnumDiagramLocation, MapPfd, ShapePfd, ShapePfdUpdate } from 'types/map/Pfd';
import * as Yup from 'yup'

interface PropsModalEditShape {
  visible: boolean;
  close: () => void;
  edit: (id: number, shape: DiagramaMainPfdUpdate) => void;
  currentShape: MapPfd;
}
const ModalEditShape = ({ visible, close, edit, currentShape }: PropsModalEditShape) => {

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
        map_id: currentShape.id,
        location: EnumDiagramLocation.LOCATION_1
      }
      console.log("Editar", readyShape);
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

  const header = <HeaderModal className='text-xs' title='DIAGRAMA PFD ETAPA DE COLECTOR PRIMARIO'></HeaderModal>
  return (
    <Dialog
      header={header}
      visible={visible}
      footer={footer}
      style={{ width: '450px' }}
      onHide={close}
      draggable={false}
    >
      <CustomColorPickerInput
        name={"color_shape"}
        label="Seleccione Color"
        value={formik.values.color_shape}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.color_shape && formik.touched.color_shape}
        errors={formik.errors.color_shape}
      />



    </Dialog>
  );
}

export default ModalEditShape;