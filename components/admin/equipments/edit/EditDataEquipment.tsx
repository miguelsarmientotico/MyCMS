import React, { useState, DragEvent, useRef } from 'react'

import { useFormik } from 'formik';
import DropZone from './DropZone';
import { updateEquipoInteractivo } from 'api/FetchData/rest/InteractivosFetch';
import { Toast } from 'primereact/toast';
import router from 'next/router';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import * as Yup from 'yup'
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import CustomInputImageEdit from 'components/evaluations/admin/forms/CustomInputImageEdit';
import { IMAGE_GIFT } from 'components/evaluations/admin/forms/CustomInputImage';
import { Button } from 'primereact/button';
import { HTML_EDITOR_EQUIPMENT } from 'types/ConstantesShape';

const EditDataEquipment = ({ equipment, editData }: any) => {
  const setFormImageCurrent = (keyName: string, alt = "") => {
    if (equipment[keyName]) {
      return {
        src: equipment[keyName],
        name: alt,
      };
    }
    return null;
  }
  const formik = useFormik({
    initialValues: {
      name: equipment.name == null ? '' : equipment.name,
      name_english: equipment.name_english == null ? '' : equipment.name_english,
      code: equipment.code == null ? '' : equipment.code,
      file_id: equipment.file_id == null ? '' : equipment.file_id,
      url_iteractivo: equipment.url_iteractivo == null ? '' : equipment.url_iteractivo,
    },
    validationSchema: Yup.object({

    }),
    onSubmit: (formulario) => {
      actualizarData(formulario);
    }
  })

  const [description_1, setDescription_1] = useState<any>(equipment.description_1 == null ? '' : equipment.description_1);
  const [description_2, setDescription_2] = useState<any>(equipment.description_2 == null ? '' : equipment.description_2);


  const [image_main, setImageMain] = useState<File | null>();
  const [imageMainError, setImageMainError] = useState<string>("");
  const [image_cover, setImageCover] = useState<File | null>();
  const [imageCoverError, setImageCoverError] = useState<string>("");
  const [image_gift, setImageGift] = useState<File | null>();
  const [imageGiftError, setImageGiftError] = useState<string>("");
  const [video_imagen, setImageVideo] = useState<File | null>();
  const [imageVideoError, setImageVideoError] = useState<string>("");

  const [imageUrlMain, setImageUrlMain] = useState<any>(setFormImageCurrent('main'));
  const [imageUrlCover, setImageUrlCover] = useState<any>(setFormImageCurrent('cover'))
  const [imageUrlGift, setImageUrlGift] = useState<any>(setFormImageCurrent('gift'))
  const [imageUrlVideoImage, setImageUrlVideoImage] = useState<any>(setFormImageCurrent('video_imagen'));



  const toast = useRef<any>(null);
  const updateEquipmentHandler = async (formulario: any) => {
    let fullData = new FormData();

    if (formik.values.name != '')
      fullData.append("name", formik.values.name);
    if (formik.values.code != '')
      fullData.append("code", formik.values.code);
    if (formik.values.name_english != '')
      fullData.append("name_english", formik.values.name_english);
    if (description_1 != '')
      fullData.append("description_1", description_1);
    if (description_2 != null)
      fullData.append("description_2", description_2);
    if (formik.values.file_id && formik.values.file_id != '')
      fullData.append("file_id", formik.values.file_id);
    if (formik.values.url_iteractivo && formik.values.url_iteractivo != '')
      fullData.append("url_iteractivo", formik.values.url_iteractivo);
    if (image_gift)
      fullData.append("image_gift", image_gift);
    if (image_main)
      fullData.append("image_main", image_main,);
    if (image_cover)
      fullData.append("image_cover", image_cover);
    if (video_imagen)
      fullData.append("video_imagen_new", video_imagen);

    editData(fullData);

    //const requestUpdate = await updateEquipoInteractivo(equipment.id, fullData, session.accessToken);
    //console.log(requestUpdate);

  }

  const actualizarData = async (formulario: any) => {
    updateEquipmentHandler(formulario);
  }


  return (
    <div className='mt-0 '>
      <div className='text-lg text-black dark:text-white font-semibold mb-2'>Actualizar Datos del Interactivo</div>
      <Toast ref={toast} position="top-right" />

      <CustomInput
        label="Código"
        name="code"
        value={formik.values.code}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.code && formik.touched.code}
        errors={formik.errors.code}
        className="dark:text-white "
      />
      <CustomInput
        label="Nombre"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name && formik.touched.name}
        errors={formik.errors.name}
        className="dark:text-white "
      />
      <CustomInput
        label="Nombre en Ingles"
        name="name_english"
        value={formik.values.name_english}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name_english && formik.touched.name_english}
        errors={formik.errors.name_english}
        className="dark:text-white "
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
      <CustomInput
        label="Folder Padre"
        name="file_id"
        value={formik.values.file_id}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.file_id && formik.touched.file_id}
        errors={formik.errors.file_id}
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
      <CustomInputImageEdit
        label="Imagen Principal"
        imageFile={image_main}
        setImageFile={setImageMain}
        error={imageMainError}
        setError={setImageMainError}
        imageUrl={imageUrlMain}
        setImageUrl={setImageUrlMain}
        className="dark:text-white"
      />

      <CustomInputImageEdit
        label="Imagen Pre-visualización"
        imageFile={image_cover}
        setImageFile={setImageCover}
        error={imageCoverError}
        setError={setImageCoverError}
        imageUrl={imageUrlCover}
        setImageUrl={setImageUrlCover}
        className="dark:text-white"
      />

      <CustomInputImageEdit
        label="Imagen Gif Animada"
        imageFile={image_gift}
        setImageFile={setImageGift}
        error={imageGiftError}
        setError={setImageGiftError}
        imageUrl={imageUrlGift}
        setImageUrl={setImageUrlGift}
        formatAccept={IMAGE_GIFT}
        className="dark:text-white"
      />
      <CustomInputImageEdit
        label="Imagen de Video"
        imageFile={video_imagen}
        setImageFile={setImageVideo}
        error={imageVideoError}
        setError={setImageVideoError}
        imageUrl={imageUrlVideoImage}
        setImageUrl={setImageUrlVideoImage}
        className="dark:text-white"
      />

      <div className='flex space-x-4 mt-5 justify-end'>

        <Button label="GUARDAR" icon="pi pi-check" className="p-button-outlined p-button-success p-button-sm" onClick={() => formik.handleSubmit()} />
        <Button label="VOLVER" icon="pi pi-times" className="p-button-outlined p-button-danger p-button-sm" onClick={() => { router.back(); }} />

      </div>

    </div>
  )
}

export default EditDataEquipment
