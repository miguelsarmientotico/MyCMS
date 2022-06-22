import FileToUpload from 'components/admin/equipments/utilities/FileToUpload';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { useRouter } from 'next/router';
import { InputText } from 'primereact/inputtext';
import { ProgressBar } from 'primereact/progressbar'
import React, { useState } from 'react'
interface PropsFileUpload {
  file: File,
  ord: number
}
type StatusFile = {
  status: 0 | 1 | 2 | 3;
}
const RowFileUpload = ({ file, ord }: PropsFileUpload) => {
  const [status, setStatus] = useState<StatusFile>({ status: 0 })

  const [nombreDocument, setNombreDocument] = useState(file.name);
  const [firstCode, setFirstCode] = useState("");
  const [secondCode, setSecondCode] = useState("");
  const [orden, setOrden] = useState<string>(`${ord}`);

  const [progressL, setprogressL] = useState(0);

  const route = useRouter();
  const session = useGetCustomSession();



  const DocumentStatus = () => {
    if (status.status == 0) {
      return (<div className='text-yellow-300'>Listo para Subir</div>)
    } else if (status.status == 1) {
      return (<ProgressBar value={progressL}></ProgressBar>)
    } else if (status.status == 2) {
      return <div className='text-green-500'>Archivo subido</div>
    } else {
      return (<div className='text-red-500'>Se produjo un error</div>)
    }
  }

  const updateEquipmentHandler = async () => {
    if (file) {
      let uploader = new FileToUpload(file, `${route.query.id}`, `${session?.accessToken}`, 'file', "/createFilesStorage");
      await uploader.uploadFileWithProgress(setprogressL);
    }

  }

  return (
    <tr className=''>
      <td className='w-1/12 p-2 text-center border-b-2 border-gray-50'>
        <InputText id="username4" className='h-8 w-12' value={orden} onChange={(e) => setOrden(e.target.value)} />
      </td>
      <td className='w-3/12 p-2 border-b-2 border-gray-50'>
        {/*  {`${file.name}`} - <span className='font-bold'>{`${(file.size / 1024000).toFixed(3)} MB`}</span> */}
        <div className='p-3'>
          <span className="p-float-label my-6">
            <InputText id="username1" className='h-8 w-full' value={nombreDocument} onChange={(e) => setNombreDocument(e.target.value)} />
            <label htmlFor="username1" className='font-bold text-pantone-325'>Nombre</label>
          </span>
          <span className="p-float-label my-6">
            <InputText id="username2" className='h-8 w-full' value={firstCode} onChange={(e) => setFirstCode(e.target.value)} />
            <label htmlFor="username2" className='font-bold text-pantone-325'>Codigo Inco</label>
          </span>
          <span className="p-float-label my-6">
            <InputText id="username3" className='h-8 w-full' value={secondCode} onChange={(e) => setSecondCode(e.target.value)} />
            <label htmlFor="username3" className='font-bold text-pantone-325'>Codigo Betchel</label>
          </span>

        </div>
      </td>
      <td className='w-2/12 p-2 text-center border-b-2 border-gray-50'>{file.type}</td>
      <td className='w-3/12 p-2 text-center border-b-2 border-gray-50'>
        <DocumentStatus />
      </td>
    </tr>
  )
}

export default RowFileUpload