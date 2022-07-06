import { useFormik } from 'formik';
import { Dialog } from 'primereact/dialog'
import React, { useEffect, useState } from 'react'
import * as Yup from 'yup'

import { CREATE_ESPECIFIC_FILE, CREATE_FILE, CREATE_FOLDER, CREATE_LEVEL, FILE_CONTENT, LEVEL_CONTENT } from 'types/Constantes';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import { IconStructure } from 'types/UsefullTypes';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { createFolderRequest, getAllIcons } from 'api/FetchData/rest/FilesFetch';
import ButtonSelectionIcon from 'components/admin/interactivos/files/ButtonSelectionIcon';
import { useRouter } from 'next/router';
import { createLevelRequest, mainLevel } from 'api/FetchData/rest/LevelsFetch';
interface PropsModalCreateContent {
  type: number,
  status: boolean,
  closeModal: () => void,
  toast: any,
  icons: IconStructure[],
  refreshLevel: () => Promise<void>
  refreshFolder: () => Promise<void>
}

const ModalCreate = ({ type, status, closeModal, toast, icons, refreshLevel, refreshFolder }: PropsModalCreateContent) => {
  const session = useGetCustomSession();
  const router = useRouter();
  const [validationSchema, setValidationSchema] = useState<any>({});
  const [headerContent, setHeaderContent] = useState<JSX.Element>(<></>);
  const [url_icon, setUrl_icon] = useState<any>();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      nameItem: "",
      orden_create: "0"
    }, onSubmit: (values) => {
      createNewElement();
    },
    validationSchema: Yup.object(validationSchema)
  })


  useEffect(() => {
    ByTypeRenderer();
  }, [type])

  const createNewElement = async () => {
    setLoading(true);
    try {
      if (type == CREATE_FOLDER) {
        if (router.query.type && router.query.type == FILE_CONTENT) {
          const request = await createFolderRequest({
            name: formik.values.nameItem,
            documentType: 1,
            icon_url: url_icon,
            slug: formik.values.orden_create,
            parent_id: router.query.id
          }, session?.accessToken)
          refreshFolder();
        } else {
          const request = await createFolderRequest({
            name: formik.values.nameItem,
            documentType: 1,
            icon_url: url_icon,
            slug: formik.values.orden_create,
            level_id: router.query.id ? router.query.id : mainLevel
          }, session?.accessToken)
          refreshLevel();
        }

      } else if (type == CREATE_LEVEL) {
        const request = await createLevelRequest({
          name: formik.values.nameItem,
          parent_id: router.query.id ? router.query.id : mainLevel,
          slug: formik.values.orden_create,
        }, session?.accessToken)
        refreshLevel();
      }
      toast.current.show({ severity: 'success', summary: 'Operacion Copletada', detail: "Se creo el registro", life: 2000 });
      closeModal();
      cleanFields();
    } catch (error) {
      toast.current.show({ severity: 'error', summary: 'Error', detail: "Verifique los datos", life: 2000 });
    } finally {
      setLoading(false);
    }
  }


  const footerContent = () => {
    return (
      <form onSubmit={formik.handleSubmit}>
        <div className='flex justify-end'>
          <button type='submit' className='p-2 border-2 bg-white text-gray-700 rounded-md border-black'>
            {loading ? <i className="pi pi-spin pi-spinner" style={{ 'fontSize': '2em' }}></i> : "Crear"}
          </button>
          <div className='cursor-pointer p-2 bg-red-500 text-white rounded-md' onClick={() => {
            closeModal();
            cleanFields();
          }}>Cancelar</div>
        </div>
      </form>
    )
  }

  const ByTypeRenderer = () => {
    switch (type) {
      case CREATE_LEVEL: {
        setHeaderContent(<>Crear nuevo Nivel</>)
        setValidationSchema({
          nameItem: Yup.string().required("Campo requerido"),
        })
        break;
      }
      case CREATE_FOLDER: {
        setHeaderContent(<>Crear nuevo Folder</>)
        setValidationSchema({
          nameItem: Yup.string().required("Campo requerido"),
        })
        break;
      }
      default:
        break;
    }
  }

  const cleanFields = () => {
    formik.resetForm();
    setUrl_icon(null);
  }



  return (
    <>
      <Dialog header={headerContent} visible={status} footer={footerContent} className="w-w80 md:w-w70 xl:w-w60" onHide={() => {
        closeModal();
        cleanFields();
      }}>
        <div>
          <CustomInput
            label="Nombre: "
            name="nameItem"
            value={formik.values.nameItem}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.nameItem}
            touchedError={formik.errors.nameItem && formik.touched.nameItem} />
          <CustomInput
            label="Orden: "
            name="orden_create"
            value={formik.values.orden_create}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.orden_create}
            touchedError={formik.errors.orden_create && formik.touched.orden_create} />
          {
            type == CREATE_FOLDER &&
            <ButtonSelectionIcon
              icons={icons}
              urlIcon={url_icon}
              setUrlIcon={setUrl_icon}
            />
          }
        </div>


      </Dialog>
    </>
  )
}

export default ModalCreate