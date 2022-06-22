import { useFormik } from 'formik';
import { Dialog } from 'primereact/dialog'
import React, { useEffect, useState } from 'react'
import * as Yup from 'yup'

import { CREATE_ESPECIFIC_FILE, CREATE_FILE, CREATE_FOLDER, CREATE_LEVEL } from 'types/Constantes';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import { IconStructure } from 'types/UsefullTypes';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { getAllIcons } from 'api/FetchData/rest/FilesFetch';
import ButtonSelectionIcon from 'components/admin/interactivos/files/ButtonSelectionIcon';
interface PropsModalCreateContent {
  type: number,
  status: boolean,
  closeModal: () => void,
  toast: any
}

const ModalCreate = ({ type, status, closeModal, toast }: PropsModalCreateContent) => {
  const session = useGetCustomSession();
  const [validationSchema, setValidationSchema] = useState<any>({});
  const [headerContent, setHeaderContent] = useState<JSX.Element>(<></>);
  const [icons, setIcons] = useState<IconStructure[]>([]);
  const [url_icon, setUrl_icon] = useState<any>();

  const formik = useFormik({
    initialValues: {
      nameItem: "",
      orden_create: "0"
    }, onSubmit: (values) => {
      console.log(values, url_icon);
    },
    validationSchema: Yup.object(validationSchema)
  })


  useEffect(() => {
    ByTypeRenderer();
  }, [type])




  const footerContent = () => {
    return (
      <form onSubmit={formik.handleSubmit}>
        <div className='flex justify-end'>
          <button type='submit' className='p-2 border-2 bg-white text-gray-700 rounded-md border-black'>Crear</button>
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
        getIconsFulled();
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

  const getIconsFulled = async () => {
    const request = await getAllIcons(session?.accessToken);
    const payload = await request.data;
    setIcons(payload.data);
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
        {
          type == CREATE_LEVEL &&
          <div>
            <CustomInput
              label="Nombre: "
              name="nameItem"
              value={formik.values.nameItem}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              errors={formik.errors.nameItem}
              touchedError={formik.errors.nameItem && formik.touched.nameItem} />
          </div>
        }
        {
          type == CREATE_FOLDER &&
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

            <ButtonSelectionIcon
              icons={icons}
              urlIcon={url_icon}
              setUrlIcon={setUrl_icon}
            />

          </div>
        }
      </Dialog>
    </>
  )
}

export default ModalCreate