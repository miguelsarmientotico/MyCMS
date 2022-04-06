import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useGetCustomSession } from "hooks/useCustomSession";
import { useRouter } from "next/router";


import CustomInputImage from "components/evaluations/admin/forms/CustomInputImage";
import { formToFormData } from "api/FetchData/Utils";

const ModalCreatePlant
  = ({ visible, close, saveData }: any) => {
    const router = useRouter();
    const session = useGetCustomSession();
    const [imageFile, setImageFile] = useState<File | null>();
    const [imageError, setImageError] = useState<string>("");
    const formik = useFormik({
      initialValues: {
        code: "",
        name: "",
        description: "",
        location: "",
        latitud: "",
        longitud: "",
      },
      validationSchema: Yup.object({
        name: Yup.string().required("Campo requerido"),
        latitud: Yup.number().typeError('Debes especificar un numero'),
        longitud: Yup.number().typeError('Debes especificar un numero'),
      }),
      onSubmit: (valores) => onSubmit(valores)
    });

    const getCoordenada = () => {
      let cordenada = "";
      if (formik.values.latitud && formik.values.longitud) {
        let obj = { latitud: formik.values.latitud, longitud: formik.values.longitud };
        cordenada = JSON.stringify(obj);
      }
      return cordenada;
    }

    const onSubmit = async (formulario: any) => {

      formulario = { ...formulario, coordinates_plant: getCoordenada() };
      const file_id = router.query.file + "";
      let formData = formToFormData(formulario);
      formData.append('file_id', file_id);
      if (imageFile) {
        formData.append('image', imageFile);
      }
      saveData(formData);

    }

    const resetForm = () => {
      formik.resetForm();
      setImageError("");
      setImageFile(null);
    }

    useEffect(() => {
      resetForm();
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
      <Dialog header="Crear Planta Virtual" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>

        <CustomInput
          label="Código"
          name="code"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.code && formik.touched.code}
          errors={formik.errors.code}
        />
        <CustomInput
          label="Nombre"
          name="name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.name && formik.touched.name}
          errors={formik.errors.name}
        />
        <CustomInput
          label="Path Compilado"
          name="description"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.description && formik.touched.description}
          errors={formik.errors.description}
        />
        <CustomInput
          label="Localización"
          name="location"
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
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                touchedError={formik.errors.latitud && formik.touched.latitud}
                errors={formik.errors.latitud}
              /></div>
            <div><CustomInput
              label="Longitud"
              name="longitud"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              touchedError={formik.errors.longitud && formik.touched.longitud}
              errors={formik.errors.longitud}
            /></div>
          </div>
        </div>


        <CustomInputImage label="Imagen" imageFile={imageFile} setImageFile={setImageFile} error={imageError} setError={setImageError}></CustomInputImage>

      </Dialog>
    )
  }

export default ModalCreatePlant

