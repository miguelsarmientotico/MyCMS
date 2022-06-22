import { useGetCustomSession } from 'hooks/useCustomSession';
import { Dialog } from 'primereact/dialog'
import React, { useState, useEffect, useRef } from 'react'
import DropZoneMultiple from './DropZoneMultiple';
import { ProgressBar } from 'primereact/progressbar';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { AiOutlineClear } from "@react-icons/all-files/ai/AiOutlineClear";
import { ImBoxRemove } from "@react-icons/all-files/im/ImBoxRemove";
import { ImCancelCircle } from "@react-icons/all-files/im/ImCancelCircle";
import RowFileUpload from './RowFileUpload';


interface PropsModalUpdate {
  status: boolean,
  closeModal: () => void,
  toast: any
}

const ModalUpdateFile = ({ status, closeModal, toast }: PropsModalUpdate) => {

  const session = useGetCustomSession();
  const [errors, setErrors] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [infoFiles, setInfoFiles] = useState<any[]>([]);
  const [progressFiles, setProgressFiles] = useState<any[]>([]);

  const closeAndClean = () => {
    closeModal();
  }

  useEffect(() => {
    const info = files.map((file) => {
      return {
        name: file.name,
        size: `${(file.size / 1024000).toFixed(3)} MB`,
        type: file.type
      }
    })
    const prb = files.map(() => {
      return 0
    })
    setInfoFiles(info);
    setProgressFiles(prb)
  }, [files])

  const clearItems = () => {
    setInfoFiles([]);
    setFiles([]);
  }

  const footerContent = () => {
    return (
      <div className='flex justify-end'>
        <div className='justify-end'>
          <div className='flex'>
            <button className='flex items-center bg-gray-50 text-black p-2 mx-1 rounded border-2 border-gray-900' autoFocus onClick={() => {
              console.log("Subiendo archivos")
            }} >
              <ImBoxRemove />Subir
            </button>
            <button className='flex items-center bg-red-500 text-white p-2 mx-1 rounded' onClick={() => { clearItems(); closeModal(); }} >
              <ImCancelCircle />Cancelar
            </button>
          </div>
        </div>
      </div>
    )
  }




  return (
    <Dialog visible={status} onHide={closeAndClean} header={"Subir archivos"} className="w-w90 md:w-w80 xl:w-w90 max-h-10/12 overflow-y-auto" footer={footerContent}>
      <div className=''>
        <div className='text-green-600 border-l-4 border-green-600'><span className='px-2 text-sm'>{`Se han cargado ${files.length} archivos`}</span></div>
        <DropZoneMultiple errors={errors} files={files} format=".mp4,.pdf" setErrors={setErrors} setFiles={setFiles} size={1228800000} />
        {
          errors.length > 0 &&
          <ul className='mx-2'>
            {
              errors.map((err) => {
                return (
                  <li>{err}</li>
                )
              })
            }
          </ul>
        }
      </div>
      <div>
        <div>
          <div className="card">
            <div className='flex'>
              <h5 className='text-xl font-semibold mt-3 mb-2 mx-2'>Documentos Cargados {`(${files.length})`}</h5>
              <button className='my-auto p-1 flex bg-red-400 items-center rounded text-white' onClick={() => { clearItems(); }}>
                <AiOutlineClear />
              </button>
            </div>
            <div className='w-full'>

              <table className='w-full mb-20'>
                <thead className='bg-gray-50'>
                  <tr className='text-gray-500 rounded'>
                    <th className='w-1/12 p-2'>N°</th>
                    <th className='w-6/12 p-2'>Campos</th>
                    <th className='w-2/12 p-2'>Tipo</th>
                    <th className='w-3/12 p-2'>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    files.map((file, index) => {
                      return (
                        <RowFileUpload file={file} ord={index} />
                      )
                    })
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

    </Dialog>
  )
}

export default ModalUpdateFile