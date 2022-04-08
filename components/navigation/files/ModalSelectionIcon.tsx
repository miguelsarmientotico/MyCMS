import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_PLANTA_VIRTUAL, TIPO_SHARE_POINT, TIPO_SISTEMA_EVALUACION, TIPO_TROUBLESHOOTING } from "types/FolderTypes";
import { FilesStructure, IconStructure } from "types/UsefullTypes";
import { InputText } from "primereact/inputtext";

import Image from "next/image";
import Select from 'react-select';



const ModalSelectionIcon = ({ visible, close, icons, urlIcon, setUrlIcon }: any) => {
  const [iconFocus, setIconFocus] = useState<IconStructure>();
  const footerIconSelection = () => {

    return (
      <div className='flex justify-end my-2'>
        <button className='rounded border-2 border-gray-900 p-1' onClick={() => {
          setUrlIcon(iconFocus?.url);
          closeModal();
        }}>Seleccionar</button>
        <button className='rounded border-2 border-red-600 p-1 bg-red-500 text-white' onClick={closeModal}>Cancelar</button>
      </div>
    )
  }
  const setFocusIcon = () => {
    if (urlIcon) {
      const item = icons.find((element: IconStructure) => element.url == urlIcon);
      if (item) {
        setIconFocus(item);
      }
    } else {
      setIconFocus(undefined);
    }
  }
  useEffect(() => {
    if (visible) {
      setFocusIcon();
    }
  }, [visible])

  const closeModal = () =>{ 
     //setIconFocus(undefined);
     close();
     
  }

  return (
    <div>
      <Dialog header="Seleccionar Icono" draggable={false} footer={footerIconSelection} visible={visible} className='w-11/12 md:w-7/12 xl:3/6 m-5' onHide={closeModal}>

        <div className="flex flex-col w-full overflow-y-auto border-2 border-black  max-h-80">
          <div className="flex flex-row flex-wrap ">
            {
              icons.map((icon: any) => {
                if (icon.url) {
                  return (
                    <div className={`relative w-24 h-24 bg-gray-800  m-1 rounded-sm ${icon.id == iconFocus?.id ? 'border-4 border-blue-700' : ''}`} onClick={() => {
                      setIconFocus(icon)
                    }}>
                      <Image src={icon.url} layout="fill" />
                    </div>
                  )
                }
              })
            }
          </div>
        </div>
        <div className="flex w-full mb-4">
          <div className="flex flex-row justify-center w-full">
            <div className={'relative w-24 h-24 bg-gray-800  m-1 rounded-sm'}>
              <Image src={iconFocus?.url ? iconFocus?.url : '/file/imagen.svg'} layout='fill' />
            </div>
          </div>
        </div>

      </Dialog>
    </div>
  )
}

export default ModalSelectionIcon
