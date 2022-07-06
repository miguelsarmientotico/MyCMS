import { useGetCustomSession } from 'hooks/useCustomSession';
import { Dialog } from 'primereact/dialog'
import React, { useState, useEffect, useRef } from 'react'
import DropZoneMultiple from './DropZoneMultiple';
import { AiOutlineClear } from "@react-icons/all-files/ai/AiOutlineClear";
import { ImBoxRemove } from "@react-icons/all-files/im/ImBoxRemove";
import { ImCancelCircle } from "@react-icons/all-files/im/ImCancelCircle";
import RowFileUpload from './RowFileUpload';
import { useRouter } from 'next/router';


interface PropsModalUpdate {
  status: boolean,
  closeModal: () => void,
  toast: any,
  refresh: () => Promise<void>
}

const ModalUpdateFile = ({ status, closeModal, toast, refresh }: PropsModalUpdate) => {
  const [errors, setErrors] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [availableToClose, setAvailableToClose] = useState(true);
  const route = useRouter();
  const session = useGetCustomSession();

  const closeAndClean = () => {
    if (availableToClose) {
      closeModal();
      setFiles([]);
      refresh();
    } else {
      toast.current.show({ severity: 'warn', summary: 'Accion negada', detail: 'Cancele la descarga de los archivos para cerrar' });
    }
  }

  const footerContent = () => {
    return (
      <div className='flex justify-end'>
        <div className='justify-end'>
          <div className='flex'>
            <button className='flex items-center bg-red-500 text-white p-2 mx-1 rounded' onClick={() => { closeAndClean(); }} >
              <ImCancelCircle />Cerrar
            </button>
          </div>
        </div>
      </div>
    )
  }

  const removeItemFIle = (index: number) => {
    let newArray = files.filter((e, pos) => index != pos)
    setFiles(newArray);
  }




  return (
    <Dialog visible={status} onHide={closeAndClean} header={"Subir archivos"} className="w-w90 md:w-w80 xl:w-w90 max-h-10/12 overflow-y-auto" footer={footerContent}>
      <div className=''>
        <div className='text-green-600 border-l-4 border-green-600'><span className='px-2 text-sm'>{`Se han cargado ${files.length} archivos`}</span></div>
        <DropZoneMultiple errors={errors} files={files} format=".mp4,.pdf" setErrors={setErrors} setFiles={setFiles} size={1228800000} multiple={true} />
        {
          errors.length > 0 &&
          <ul className='mx-2'>
            {
              errors.map((err, index) => {
                return (
                  <li className='flex items-center'> <ImCancelCircle className='text-red-500 mx-1' onClick={() => {
                    let nerr = errors.filter((e, pos) => index != pos);
                    setErrors(nerr);
                  }} /> {err}</li>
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
              <button className='my-auto p-1 flex bg-red-400 items-center rounded text-white' onClick={() => { setFiles([]); }}>
                <AiOutlineClear />
              </button>
            </div>
            <div className='w-full'>

              <table className='w-full mb-20'>
                <thead className='bg-gray-50'>
                  <tr className='text-gray-500 rounded'>
                    <th className='w-1/12 p-2'>N°</th>
                    <th className='w-6/12 p-2'>Campos</th>
                    <th className='w-1/12 p-2'>Revisión</th>
                    <th className='w-3/12 p-2'>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    files.map((file, index) => {
                      return (
                        <RowFileUpload
                          file={file}
                          ord={index}
                          removeItem={removeItemFIle}
                          token={`${session?.accessToken}`}
                          parent={`${route.query.id}`}
                          setAvailability={setAvailableToClose}
                          availability={availableToClose}
                          toast={toast} />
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