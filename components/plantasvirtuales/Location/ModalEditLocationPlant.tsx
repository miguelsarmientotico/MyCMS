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
import { confirmDialog } from 'primereact/confirmdialog';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react'
import { HTML_EDITOR_INFORMATION_SHAPE, REGEX_COLOR_HEXADECIMAL, TYPE_INFORMATION_SHAPE } from 'types/ConstantesShape';
import { ShapeAlarmStore, TypeShapeContent } from 'types/map/MapShape';
import { DiagramaMainPfdStore, EnumDiagramLocation, MapPfd, ShapePfdStore } from 'types/map/Pfd';
import * as Yup from 'yup'
import { ICoordenada } from './MapVirtualEdit';


interface PropsModalEditLocationPlant {
  visible: boolean;
  close: any;
  save: (idPlant: any, form:{ coordenada: ICoordenada, name: string}) => void;
  plants: any[];
  currentLocation: ICoordenada;
}
const ModalEditLocationPlant = ({ visible, close, save, plants, currentLocation }: PropsModalEditLocationPlant) => {

  const router = useRouter();
  const session = useGetCustomSession();
  const [plantsSelect, setPlantsSelect] = useState<MapPfd[]>(plants);
  const [currentSelect, setCurrentSelect] = useState<any>("");
  const [error, setError] = useState<string>("");

  const formik = useFormik({
    initialValues: {
      latitud: "",
      longitud: "",
    },
    validationSchema: Yup.object({
      latitud: Yup.number().typeError('Debes especificar un numero'),
      longitud: Yup.number().typeError('Debes especificar un numero'),
    }),
    onSubmit: (values) => handleSubmit(values)
  })

  const handleSubmit = (values: ICoordenada) => {
    if (isValidForm()) {
      let data = {
        name: getNombre(),
        coordenada: values
      }
      confirmSave(data);
    }
  }
  const getNombre = () =>{
    let plant = plants.find(plant=>plant.id == currentSelect);
    return plant?.name;
  }
  const isValidForm = () => {
    let valid = true;
    if (currentSelect) {
      setError("");
    } else {
      setError("Campo Requerido");
      valid = false;
    }
    return valid;
  }

  const setFormValues = () => {
    setPlantsSelect(plants);
    formik.setValues({
      longitud: currentLocation.longitud,
      latitud: currentLocation.latitud
    })
  }
  useEffect(() => {
    if (visible) {
      resetForm();
      setFormValues();
    }

  }, [visible]);


  const confirmSave = (data: { coordenada: ICoordenada, name: string}) => {
    let message = `¿Estas seguro de guardar los cambios?`;
    confirmDialog({
      message: message,
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: "Si",
      rejectLabel: "No",
      accept: () => {
        save(currentSelect, data);
      },
      reject: () => { }
    });
  }




  const resetForm = () => {
    formik.resetForm();
    setCurrentSelect(null);
    setError("");

  }
  const footer = (
    <React.Fragment>
      <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={() => {
        formik.resetForm();
        close();
      }} />
      <Button label="Guardar" icon="pi pi-save" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );

  const handleSelectMap = (objectSelect: any) => {
    setCurrentSelect(objectSelect.value);
  }

  return (
    <div>
      <Dialog draggable={false} header="Actualizar Ubicación" visible={visible} footer={footer} style={{ width: '60vw', minHeight: "32rem" }} onHide={close}>
        <div>
          <CustomSelect
            label="Seleccione la Planta Virtual"
            onChange={handleSelectMap}
            options={plantsSelect}
            optionLabel="name"
            optionValue='id'
            value={currentSelect}
            maxMenuHeight={250}
          />
          {error && <small className="p-error p-d-block">{error}</small>}
        </div>

        <div>

          <div className="grid grid-cols-2 gap-6 hidden">
            <div>
              <CustomInput
                label="Latitud"
                name="latitud"
                value={formik.values.latitud}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                touchedError={formik.errors.latitud && formik.touched.latitud}
                errors={formik.errors.latitud}
              /></div>
            <div><CustomInput
              label="Longitud"
              name="longitud"
              value={formik.values.longitud}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              touchedError={formik.errors.longitud && formik.touched.longitud}
              errors={formik.errors.longitud}
            /></div>
          </div>
        </div>




      </Dialog>
    </div>
  )
}

export default ModalEditLocationPlant