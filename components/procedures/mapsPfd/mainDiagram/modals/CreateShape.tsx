import { getMapsPfd } from 'api/FetchData/pfds/DiagramMainPfdService';
import CustomColorPicker, { CustomColorPickerInput } from 'components/evaluations/admin/forms/CustomColorPicker';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomInputArea from 'components/evaluations/admin/forms/CustomInputArea';
import CustomSelect from 'components/evaluations/admin/forms/CustomSelect';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react'
import { HTML_EDITOR_INFORMATION_SHAPE, REGEX_COLOR_HEXADECIMAL, TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';
import { ShapeAlarmStore, TypeShapeContent } from 'types/map/MapShape';
import { DiagramaMainPfdStore, EnumDiagramLocation, MapPfd, ShapePfdStore } from 'types/map/Pfd';
import * as Yup from 'yup'


interface PropsCreateShape {
  visible: boolean;
  close: any;
  save: (shape: DiagramaMainPfdStore) => void;
}
const CreateShape = ({ visible, close, save }: PropsCreateShape) => {

  const router = useRouter();
  const session = useGetCustomSession();
  const [mapsPfd, setMapsPfd] = useState<MapPfd[]>([]);
  const [currentPfdId, setCurrentPfdId] = useState<any>("");
  const [error, setError] = useState<string>("");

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
    onSubmit: (values) => handleSubmit(values)
  })

  const handleSubmit = (values: any) => {
    if (isValidForm()) {
      let readyShape = {
        color_shape: getColorHex(),
        map_id: currentPfdId,
        location: EnumDiagramLocation.LOCATION_1
      }
      console.log("Creando", readyShape);
      save(readyShape);
    }
  }

  const isValidForm = () => {
    let valid = true;
    if (currentPfdId) {
      setError("");
    } else {
      setError("Campo Requerido");
      valid = false;
    }
    return valid;
  }

  const getMaps = async () => {
    const maps = await getMapsPfd(session?.accessToken);
    setMapsPfd(maps);
  }
  useEffect(() => {
    if (visible) {
      resetForm();
      getMaps();
    }

  }, [visible]);



  const getColorHex = () => {
    let color = formik.values.color_shape;
    if (color && color.indexOf("#") == -1) {
      return `#${color}`
    }
    return color;
  }


  const resetForm = () => {
    formik.resetForm();
    setCurrentPfdId(null);
    setError("");

  }
  const footer = (
    <React.Fragment>
      <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={() => {
        formik.resetForm();
        close();
      }} />
      <Button label="Agregar" icon="pi pi-save" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );

  const handleSelectMap = (objectSelect: any) => {
    setCurrentPfdId(objectSelect.value);
  }

  return (
    <div>
      <Dialog draggable={false} header="Crear" visible={visible} footer={footer} style={{ width: '60vw' }} onHide={close}>
        <div>
          <CustomSelect
            label="Seleccione el plano"
            onChange={handleSelectMap}
            options={mapsPfd}
            optionLabel="title"
            optionValue='id'
            value={currentPfdId}
          />
          {error && <small className="p-error p-d-block">{error}</small>}
        </div>
        <CustomColorPickerInput
          name={"color_shape"}
          label="Seleccione Color"
          value={formik.values.color_shape}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.color_shape && formik.touched.color_shape}
          errors={formik.errors.color_shape}
        />

        <div className='h-24'>

        </div>




      </Dialog>
    </div>
  )
}

export default CreateShape