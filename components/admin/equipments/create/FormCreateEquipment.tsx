import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useRouter } from "next/router";
import CustomInputArea from "components/evaluations/admin/forms/CustomInputArea";
import CustomTextHtml from "components/evaluations/admin/forms/CustomTextHtml";
import CustomInputImage, { IMAGE_GIFT } from "components/evaluations/admin/forms/CustomInputImage";
import { formToFormData } from "api/FetchData/Utils";
import { HTML_EDITOR_EQUIPMENT } from "types/ConstantesShape";


const FormCreateEquipment = ({ createData, reset }: any) => {
  const router = useRouter();

  const [description_1, setDescription_1] = useState<any>("");
  const [description_2, setDescription_2] = useState<any>("");
  const [image_main, setImageMain] = useState<File | null>();
  const [imageMainError, setImageMainError] = useState<string>("");
  const [image_cover, setImageCover] = useState<File | null>();
  const [imageCoverError, setImageCoverError] = useState<string>("");
  const [image_gift, setImageGift] = useState<File | null>();
  const [imageGiftError, setImageGiftError] = useState<string>("");
  const [video_imagen, setImageVideo] = useState<File | null>();
  const [imageVideoError, setImageVideoError] = useState<string>("");


  const initialValues = {
    code: "",
    name: "",
    name_english: "",
    url_iteractivo: "",
  };
  useEffect(() => {
    reset.current = resetForm;
  }, [])
  const formik = useFormik({
    initialValues: { ...initialValues },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido"),
      name_english: Yup.string().required("Campo requerido"),
      code: Yup.string().required("Campo requerido"),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    const file_id = router.query.file;
    let data = { ...formulario, file_id, description_1, description_2, image_main, image_cover, image_gift, video_imagen };

    const dataForm = formToFormData(data);
    createData(dataForm);
  }

  const resetForm = () => {
    formik.resetForm();
    setDescription_1("");
    setDescription_2("");

    setImageMain(null);
    setImageMainError("");

    setImageCover(null);
    setImageCoverError("");

    setImageGift(null);
    setImageGiftError("");

    setImageVideo(null);
    setImageVideoError("");
  }

  return (
    <div>
      <CustomInput
        label="Código"
        name="code"
        value={formik.values.code}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.code && formik.touched.code}
        errors={formik.errors.code}
        className="dark:text-white"
      />
      <CustomInput
        label="Nombre"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name && formik.touched.name}
        errors={formik.errors.name}
        className="dark:text-white"
      />
      <CustomInput
        label="Nombre en Ingles"
        name="name_english"
        value={formik.values.name_english}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name_english && formik.touched.name_english}
        errors={formik.errors.name_english}
        className="dark:text-white"
      />
      <CustomInput
        label="Dirección del Interactivo"
        name="url_iteractivo"
        value={formik.values.url_iteractivo}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.url_iteractivo && formik.touched.url_iteractivo}
        errors={formik.errors.url_iteractivo}
        className="dark:text-white"
      />
      <div className='mt-2'>
        <CustomTextHtml
          label="Descripcion Primaria del Equipo"
          value={description_1}
          onChange={(text: any) => setDescription_1(text)}
          className="dark:text-white"
          items={HTML_EDITOR_EQUIPMENT}
        />
      </div>
      <div className='mt-1'>
        <CustomTextHtml
          label="Descripcion Secundaria del Equipo"
          value={description_2}
          onChange={(text: any) => setDescription_2(text)}
          className="dark:text-white"
          items={HTML_EDITOR_EQUIPMENT}
        />
      </div>


      <CustomInputImage
        label="Imagen Pricipal"
        imageFile={image_main}
        setImageFile={setImageMain}
        error={imageMainError}
        setError={setImageMainError}
        className="dark:text-white"
      />
      <CustomInputImage
        label="Imagen Pre-visualización"
        imageFile={image_cover}
        setImageFile={setImageCover}
        error={imageCoverError}
        setError={setImageCoverError}
        className="dark:text-white"
      />
      <CustomInputImage
        label="Imagen Gif Animada"
        imageFile={image_gift}
        setImageFile={setImageGift}
        error={imageGiftError}
        setError={setImageGiftError}
        formatAccept={IMAGE_GIFT}
        className="dark:text-white"
      />
      <CustomInputImage
        label="Imagen de Video"
        imageFile={video_imagen}
        setImageFile={setImageVideo}
        error={imageVideoError}
        setError={setImageVideoError}
        className="dark:text-white"
      />



      <div className='mt-5 flex space-x-3 justify-end'>
        <Button label="GUARDAR" icon="pi pi-check" className="p-button-outlined p-button-success p-button-sm" onClick={() => formik.handleSubmit()} />
        <Button label="CANCELAR" icon="pi pi-times" className="p-button-outlined p-button-danger p-button-sm" onClick={resetForm} />
      </div>
    </div>
  )
}

export default FormCreateEquipment
