import React, { useState, DragEvent, useRef } from 'react'
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { useFormik } from 'formik';
import DropZone from './DropZone';
import { updateEquipoInteractivo } from 'api/FetchData/rest/InteractivosFetch';
import { Toast } from 'primereact/toast';
import router from 'next/router';

const EditDataEquipment = ({ equipment, session }: any) => {

  const formik = useFormik({
    initialValues: {
      desc1: equipment.description_1 == null ? '' : equipment.description_1,
      desc2: equipment.description_2 == null ? '' : equipment.description_2,
      name: equipment.name == null ? '' : equipment.name,
      name_eng: equipment.name_english == null ? '' : equipment.name_english,
      code: equipment.code == null ? '' : equipment.code,
      fileID: equipment.file_id == null ? '' : equipment.file_id,
      pathInteractivo: equipment.url_iteractivo == null ? '' : equipment.url_iteractivo,
    },
    onSubmit: (e) => {

    }
  })

  const [imagenMain, setImagenMain] = useState<File | null>();
  const [imagenCover, setImagenCover] = useState<File | null>();
  const [imagenGif, setImagenGif] = useState<File | null>();
  const [imagenVideo, setImagenVideo] = useState<File | null>();
  const [waitUpdate, setWaitUpdate] = useState(false);

  const toast = useRef<any>(null);
  const updateEquipmentHandler = async () => {
    let fullData = new FormData();
    if (formik.values.name != '')
      fullData.append("name", formik.values.name);
    if (formik.values.code != '')
      fullData.append("code", formik.values.code);
    if (formik.values.name_eng != '')
      fullData.append("name_english", formik.values.name_eng);
    if (formik.values.desc1 != '')
      fullData.append("description_1", formik.values.desc1);
    if (formik.values.desc2 != '')
      fullData.append("description_2", formik.values.desc2);
    if (formik.values.fileID && formik.values.fileID != '')
      fullData.append("file_id", formik.values.fileID);
    if (formik.values.pathInteractivo && formik.values.pathInteractivo != '')
      fullData.append("url_iteractivo", formik.values.pathInteractivo);
    if (imagenGif)
      fullData.append("image_gift", imagenGif);
    if (imagenMain)
      fullData.append("image_main", imagenMain,);
    if (imagenCover)
      fullData.append("image_cover", imagenCover);
    if (imagenVideo)
      fullData.append("video_imagen_new", imagenVideo);

    const requestUpdate = await updateEquipoInteractivo(equipment.id, fullData, session.accessToken);
    console.log(requestUpdate);

  }



  return (
    <div className='mt-7 overflow-y-auto'>
      <Toast ref={toast} position="top-right" />
      <div className='space-y-7'>
        <div>
          <span className="p-float-label">
            <InputText id="name" value={formik.values.name} onChange={formik.handleChange} className='h-10' size={50} />
            <label className="dark:text-white" htmlFor="name">Nombre</label>
          </span>
        </div>
        <div>
          <span className="p-float-label">
            <InputText id="name_eng" value={formik.values.name_eng} onChange={formik.handleChange} className='h-10 text-gray-200' size={50} />
            <label className="dark:text-white" htmlFor="name_eng">Nombre en Ingles</label>
          </span>
        </div>
        <div>
          <span className="p-float-label">
            <InputText id="code" value={formik.values.code} onChange={formik.handleChange} className='h-10' size={50} />
            <label className="dark:text-white" htmlFor="code">Código</label>
          </span>
        </div>
        <div>
          <span className="p-float-label">
            <InputText id="pathInteractivo" value={formik.values.pathInteractivo} onChange={formik.handleChange} className='h-10' size={50} />
            <label className="dark:text-white" htmlFor="pathInteractivo">Dirección del Interactivo</label>
          </span>
        </div>
        <div>
          <span className="p-float-label">
            <InputText id="fileID" value={formik.values.fileID} onChange={formik.handleChange} className='h-10 ' size={50} />
            <label className="dark:text-white" htmlFor="fileID">Folder Padre</label>
          </span>
        </div>
        <div className='flex flex-col'>
          <label className="dark:text-white font-semibold" htmlFor="desc1" >Descripción Primaria del Equipo</label>
          <InputTextarea id={'desc1'} name='desc1' rows={2} cols={60} value={formik.values.desc1} onChange={formik.handleChange} autoResize />
        </div>
        <div className='flex flex-col'>
          <label className="dark:text-white font-semibold" htmlFor="desc2" >Descripción Secundaria del Equipo</label>
          <InputTextarea id={'desc2'} name='desc2' rows={2} cols={60} value={formik.values.desc2} onChange={formik.handleChange} autoResize />
        </div>
        <div>
          <div className='flex-row flex items-center space-x-4 dark:text-white'>
            <div className='w-40'>
              Imagen Principal
            </div>
            <DropZone files={imagenMain} setFiles={setImagenMain} format={".jpg, .png, .jpeg, .gif |image/*"} size={12288000} />
          </div>
          <div className='flex-row flex items-center space-x-4 dark:text-white'>
            <div className='w-40'>
              Imagen Pre-visualización
            </div>
            <DropZone files={imagenCover} setFiles={setImagenCover} format={".jpg, .png, .jpeg, .gif |image/*"} size={12288000} />
          </div>
          <div className='flex-row flex items-center space-x-4 dark:text-white'>
            <div className='w-40'>
              Imagen Gif Animada
            </div>
            <DropZone files={imagenGif} setFiles={setImagenGif} format={".jpg, .png, .jpeg, .gif |image/*"} size={12288000} />
          </div>
          <div className='flex-row flex items-center space-x-4'>
            <div className='w-40'>
              Imagen de Video
            </div>
            <DropZone files={imagenVideo} setFiles={setImagenVideo} format={".jpg, .png, .jpeg, .gif |image/*"} />
          </div>
        </div>
      </div>

      <div className='flex justify-end space-x-4'>
        {
          waitUpdate ?
            <div className='text-white rounded-md px-2 py-1 bg-green-500'>
              <i className="pi pi-spin pi-spinner" style={{ 'fontSize': '2em' }}></i>
            </div>
            :
            <button className='text-white rounded-md px-2 py-1 bg-green-500' onClick={async () => {
              setWaitUpdate(true);
              try {
                await updateEquipmentHandler();
                toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });
                setWaitUpdate(false);
              } catch (err) {
                toast.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
                setWaitUpdate(false);
              }
            }} >Actualizar</button>
        }
        <button className='text-black rounded-md px-2 py-1 border border-gray-400 dark:text-gray-200' onClick={() => { router.back() }}> Volver</button>
      </div>

    </div>
  )
}

export default EditDataEquipment
