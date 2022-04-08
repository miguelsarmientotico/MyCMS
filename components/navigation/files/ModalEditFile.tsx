import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_PLANTA_VIRTUAL, TIPO_SHARE_POINT, TIPO_SISTEMA_EVALUACION, TIPO_TROUBLESHOOTING } from "types/FolderTypes";
import { FilesStructure, IconStructure } from "types/UsefullTypes";
import { InputText } from "primereact/inputtext";

import Image from "next/image";
import Select from 'react-select';
import ModalSelectionIcon from "./ModalSelectionIcon";



const ModalEditFile = ({ currentFile, visible, editData, close, icons, folderTypes }: any) => {

  const [displayIconsUpdate, setdisplayIconsUpdate] = useState(false);
  const [tipoFolder, setTipoFolder] = useState<any>();
  const [urlIcon, setUrlIcon] = useState<string>();

  const formik = useFormik({
    initialValues: {
      nameFolder: "",
      orden: "",
      description: ""
    },
    validationSchema: Yup.object({
      nameFolder: Yup.string()
        .required("Este campo no puede ser vacio")
        .min(2, "El nombre debe contener al menos 2 caracteres"),
    })
    ,
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    if (currentFile) {
      let body: any = {
        name: formik.values.nameFolder,
        tag: currentFile.tag,
        icon_url: urlIcon,
        cover_url: currentFile.cover_url,
        documentType: tipoFolder.id,
        slug: formik.values.orden,
        description: formik.values.description
      }
      if (tipoFolder.id == TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS)
        body = { ...body, documentType: TIPO_DOCUMENTO_CARPETA_CONTENEDORA, is_pdf: 0, is_video: 1 }
      if (tipoFolder.id == TIPO_DOCUMENTO_CARPETA_CONTENEDORA)
        body = { ...body, is_pdf: 1, is_video: 0 }

      editData(currentFile.id, body);
    }
  }

  const resetForm = () => {
    formik.resetForm();
  }

  const setFormikValues = () => {
    setUrlIcon(currentFile.icon_url);
    setTipoFolder(getFolderType(currentFile))
    formik.setValues({
      nameFolder: currentFile.name,
      orden: currentFile.slug,
      description: currentFile.description
    })

  }
  useEffect(() => {
    if (visible) {
      setFormikValues()
    } else {
      resetForm();
    }

  }, [visible])

  const getFolderType = (file: FilesStructure) => {
    let type = folderTypes.find((element: any) => element.id == file.documentType);
    if (type?.id == TIPO_DOCUMENTO_CARPETA_CONTENEDORA) {
      if (file.is_pdf == false && file.is_video == true)
        type = { name: "Carpeta Contendedora de Videos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS }
    }
    return type;
  }

  const footerUpdateFolder = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={() => {
          setTipoFolder(null);
          close();
        }} />
        <Button label="Guardar" icon="pi pi-check" className="p-button-text" onClick={() => formik.handleSubmit()} />
      </div>
    );
  }

  const CustomFolderFields = () => {
    if (tipoFolder?.id == TIPO_PFD || tipoFolder?.id == TIPO_PIDS)
      return (
        <div className="field">
          <label htmlFor="description" className="block text-gray-900">Dirección:</label>
          <InputText id="description" value={formik.values.description} onChange={formik.handleChange} aria-describedby="path" className="block h-10" size={50} />
          <small id="path" className="block text-gray-500">Ubicación del interactivo.</small>
        </div>
      )
    else if (tipoFolder?.id == TIPO_PLANTA_VIRTUAL)
      return (
        <>
          <div className="field">
            <label htmlFor="description" className="block text-gray-900">Ubicación:</label>
            <InputText id="description" value={formik.values.description} onChange={formik.handleChange} aria-describedby="path" className="block h-10" size={50} />
            <small id="path" className="block text-gray-500">Localización en el mapa.</small>
          </div>
        </>
      )
    else
      return null;
  }

  return (
    <div>
      <Dialog header="Actualizar Folder" visible={visible} className='w-11/12 md:w-3/6 xl:2/5  m-5' onHide={close} footer={footerUpdateFolder}>
        <div className='space-y-3'>
          <div>Carpeta Seleccionada: {currentFile?.name}</div>
          <div>Tipo Actual: <span className='font-semibold'>{tipoFolder?.name} </span></div>
          <div>
            <Select
              className="z-20"
              options={folderTypes}
              value={tipoFolder}
              onChange={(option) => setTipoFolder(option)}
              getOptionLabel={(option) => option.name}
              getOptionValue={(option) => option.name}
              placeholder="Seleccione el Tipo de carpeta nuevo"
              noOptionsMessage={() => (<div> No se encontraro resultados </div>)} />
          </div>
          <div className="field">
            <label htmlFor="nameFolder" className="block text-gray-900">Nombre:</label>
            <InputText id="nameFolder" value={formik.values.nameFolder} onChange={formik.handleChange} onBlur={formik.handleBlur} aria-describedby="nameFolder" className="block h-10" size={50} />

            {
              formik.errors.nameFolder && formik.touched.nameFolder ? (
                <small id="username1-help" className="block text-red-500">{formik.errors.nameFolder + "*"}</small>
              ) :
                <small id="username1-help" className="block text-gray-500">Ingresa el nombre del Folder.</small>
            }
          </div>
          <div className="field">
            <label htmlFor="orden" className="block text-gray-900">Orden:</label>
            <InputText id="orden" value={formik.values.orden} onChange={formik.handleChange} aria-describedby="nameFolder" className="block h-10" size={50} />
            <small id="orden-label" className="block text-gray-500">Orden del Folder.</small>
          </div>
          <div className=''>
            <button className='p-1 my-2 border-2 border-green-600 text-gray-900 rounded-md' onClick={() => { setdisplayIconsUpdate(true) }}>
              Cambiar Icono
            </button>
            <div className='relative h-32 w-32 bg-gray-800'>
              <Image src={urlIcon ? urlIcon : '/file/imagen.svg'} layout='fill' />
            </div>
          </div>
          <CustomFolderFields />

        </div>
      </Dialog>

      <ModalSelectionIcon
        visible={displayIconsUpdate}
        close={() => setdisplayIconsUpdate(false)}
        icons={icons}
        urlIcon={urlIcon}
        setUrlIcon={setUrlIcon}
      />

    
   
    </div>
  )
}

export default ModalEditFile
