import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useGetCustomSession } from "hooks/useCustomSession";
import CustomInputImageEdit from "components/evaluations/admin/forms/CustomInputImageEdit";
import { formToFormData } from "api/FetchData/Utils";
import { useRouter } from "next/router";


const ModalEditPlant = ({ plant, visible, editData, close }: any) => {
  const session = useGetCustomSession();
  const [imageFile, setImageFile] = useState<File | null>();
  const [imageError, setImageError] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<any>(null);
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      code: "",
      name: "",
      description: "",
      location: "",
      latitud: "",
      longitud:"",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido"),
      latitud:Yup.number().typeError('Debes especificar un numero'),
      longitud:Yup.number().typeError('Debes especificar un numero'),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    console.log("FORMULARIO", formulario);
    formulario = { ...formulario, coordinates_plant: getCoordenadaNew()};
    let formData = formToFormData(formulario);

    const file_id = router.query.file + "";
    formData.append('file_id', file_id);
    
    if (imageFile) {
      formData.append('image', imageFile);
    }
    editData(plant.id, formData);


  }

  const resetForm = () => {
    formik.resetForm();
    setImageError("");
    setImageFile(null);
    setImageUrl(null);
  }

  


  const setFormImageCurrent = () => {
    if (plant.image) {
      setImageUrl({
        src: plant.image,
        name: "",
      });
    }
  }
 
  const getCoordenadaNew = () => {
    let cordenada = "";
    if(formik.values.latitud && formik.values.longitud ){
      let obj = { latitud: formik.values.latitud, longitud: formik.values.longitud};
       cordenada = JSON.stringify(obj);
    }
    return cordenada;
  }
  const getCordenada = ()=>{
    if(plant.coordinates_plant){
      return JSON.parse(plant?.coordinates_plant);
    }
    return {
      latitud:"",
      longitud:""
    }
  }
  const setFormikValues = () => {
    let cordenada = getCordenada();
    let dataMapeada = {
      code: plant.code,
      name: plant.name,
      description: plant.description,
      location: plant.location,
      file_id: plant.file_id,
      latitud:cordenada?.latitud,
      longitud:cordenada?.longitud,
    };
    formik.setValues(dataMapeada);
    setFormImageCurrent();

  }
  useEffect(() => {
    if (visible) {
      setFormikValues();
    } else {
      resetForm();
    }

  }, [visible])


  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
        <Button label="Guardar" icon="pi pi-check" className="p-button-text" onClick={() => formik.handleSubmit()} />
      </div>
    );
  }

  return (
    <Dialog header="Editar Planta Virtual" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
      <CustomInput
        label="Código"
        name="code"
        value={formik.values.code}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.code && formik.touched.code}
        errors={formik.errors.code}
      />
      <CustomInput
        label="Nombre"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name && formik.touched.name}
        errors={formik.errors.name}
      />
     
      <CustomInput
        label="Path Compilado"
        name="description"
        value={formik.values.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.description && formik.touched.description}
        errors={formik.errors.description}
      />
      <CustomInput
        label="Localización"
        name="location"
        value={formik.values.location}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.location && formik.touched.location}
        errors={formik.errors.location}
      />
      <div>
        
       <div className="grid grid-cols-2 gap-6">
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


      <CustomInputImageEdit label="Imagen" imageFile={imageFile} setImageFile={setImageFile} error={imageError} setError={setImageError} imageUrl={imageUrl} setImageUrl={setImageUrl} />

    </Dialog>
  )
}

export default ModalEditPlant
