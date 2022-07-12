import FileToUpload from 'components/admin/equipments/utilities/FileToUpload';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { useRouter } from 'next/router';
import { InputText } from 'primereact/inputtext';
import { ProgressBar } from 'primereact/progressbar'
import React, { useEffect, useRef, useState } from 'react'
import { CANCEL_UPLOADING, ERROR_UPLOADING, READY_TO_UPLOAD, REV_A, REV_B, REV_C, UPLOADED_SUCCESSFULL, UPLOADING } from 'types/Constantes';
import Select from 'react-select';
import { MdCancel } from "@react-icons/all-files/md/MdCancel";
import { MdPauseCircleFilled } from "@react-icons/all-files/md/MdPauseCircleFilled";
import { MdPlayCircleFilled } from "@react-icons/all-files/md/MdPlayCircleFilled";
import { BsFillTrashFill } from "@react-icons/all-files/bs/BsFillTrashFill";
import { getNameAndExtension } from './Functions';
import { ImBoxRemove } from '@react-icons/all-files/im/ImBoxRemove';
import Resumable from 'resumablejs';
interface PropsFileUpload {
  file: File,
  ord: number,
  removeItem: (e: number) => void,
  token: string,
  parent: string,
  setAvailability: any,
  availability: any, toast: any

}
type StatusFile = {
  status: 0 | 1 | 2 | 3 | 4;
}

const rev_s = [
  {
    name: "Revisión A",
    value: REV_A
  },
  {
    name: "Revisión B",
    value: REV_B
  },
  {
    name: "Revisión C",
    value: REV_C
  }
]

const RowFileUpload = ({ file, ord, removeItem, token, parent, setAvailability, availability, toast }: PropsFileUpload) => {
  const [fileName, setFileName] = useState(getNameAndExtension(file.name))

  const [status, setStatus] = useState<StatusFile>({ status: 0 })
  const [nombreDocument, setNombreDocument] = useState("");
  const [firstCode, setFirstCode] = useState("");
  const [secondCode, setSecondCode] = useState("");
  const [orden, setOrden] = useState<string>(`${ord}`);
  const [progressL, setprogressL] = useState(0);
  const [version, setVersion] = useState<any>(rev_s[0]);
  const [uploadingStatus, setUploadingStatus] = useState(0); //0 pause | 1 play

  const uploader = useRef<null | Resumable>(null);

  useEffect(() => {
    let newname = getNameAndExtension(file.name);
    setFileName(newname)
    setNombreDocument(newname.name)
  }, [file])


  const setResumableFormStart = async () => {
    let resumable: Resumable | null = null;

    if (fileName.extension == "mp4") {
      resumable = new Resumable({
        target: `${process.env.apiURL}/createFilesStorage`,
        query: {
          _token: '{{ csrf_token() }}',
          parent_id: parent,
          documentType: 3,
          description: nombreDocument,
          slug: `${orden}`,
          revision: version.value
        },// CSRF token
        fileType: ['pdf', 'mp4'],
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        testChunks: false,
        maxChunkRetries: 5
      });
      console.log("Setting for MP4")
    } else {
      resumable = new Resumable({
        target: `${process.env.apiURL}/createFilesStorage`,
        query: {
          _token: '{{ csrf_token() }}',
          parent_id: parent,
          documentType: 2,
          code_primary: firstCode,
          code_secondary: secondCode,
          description: nombreDocument,
          slug: `${orden}`,
          revision: version.value
        },// CSRF token
        fileType: ['pdf', 'mp4'],
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        testChunks: false,
        maxChunkRetries: 5
      });
      console.log("Setting for PDF")
    }

    resumable.on('fileAdded', function (file: any) { // trigger when file picked
      //showProgress();
      resumable?.upload() // to actually start uploading.
    });

    resumable.on('fileProgress', function (file: any) { // trigger when file progress update
      setprogressL(parseInt((file.progress() * 100).toFixed(2)))
      if (availability) {
        setAvailability(false)
      }
    });

    resumable.on('pause', () => {
      setUploadingStatus(0);
    })

    resumable.on('uploadStart', () => {
      console.log("first")
      setUploadingStatus(1);
      setStatus({ status: UPLOADING })
      if (availability) {
        setAvailability(false)
      }
    })

    resumable.on('fileSuccess', () => {
      setStatus({ status: UPLOADED_SUCCESSFULL })
      setAvailability(true);
    })


    resumable.on('fileError', function (file, response) { // trigger when there is any error
      /* alert('file uploading error.') */
      setStatus({ status: ERROR_UPLOADING })
      if (!availability) {
        setAvailability(true);
      }
    });

    resumable.on('cancel', () => {
      setStatus({ status: CANCEL_UPLOADING })
      if (!availability) {
        setAvailability(true);
      }
    })

    uploader.current = resumable;
    resumable.addFile(file);


    const PromiseSuccess = new Promise(resolve => {
      resumable?.on('fileSuccess', async function (file: any, response: any) { // trigger when file upload complete
        response = JSON.parse(response);
        resolve(response);
      });
    });
    const response = await PromiseSuccess;
    return response;
  }

  const UploadButton = () => {
    return (
      <button className='flex mx-auto items-center bg-gray-50 text-black p-1 rounded border-2 border-gray-900' onClick={() => {
        console.log("Subiendo archivos");
        setResumableFormStart();
      }} >
        <ImBoxRemove />Subir
      </button>
    )
  }

  const DocumentStatus = () => {
    if (status.status == READY_TO_UPLOAD) {
      return (
        <div className='flex flex-col justify-center'>
          <UploadButton />
          <div className='font-semibold text-black'>{`(${file.type})`}</div>
        </div>
      )
    } else if (status.status == UPLOADING) {
      return (
        <div className='flex'>
          <ProgressBar value={progressL} className="w-3/4" />
          {
            uploadingStatus == 1 &&
            <button onClick={() => {
              uploader.current?.pause();
              setUploadingStatus(0);
            }}>
              <MdPauseCircleFilled className='text-2xl text-yellow-500' />
            </button>
          }
          {
            uploadingStatus == 0 &&
            <button onClick={() => {
              uploader.current?.upload();
              setUploadingStatus(1)
            }}>
              <MdPlayCircleFilled className='text-2xl text-green-500' />
            </button>
          }
          <button onClick={() => { uploader.current?.cancel() }}>
            <MdCancel className='text-2xl text-red-500' />
          </button>
        </div>
      )
    } else if (status.status == CANCEL_UPLOADING) {
      return <div className='text-red-500'>Operación Cancelada<div className='font-semibold text-black'>{`(${file.type})`}</div><UploadButton /></div>
    } else if (status.status == ERROR_UPLOADING) {
      return <div className='text-red-500'>Error en la Operación<div className='font-semibold text-black'>{`(${file.type})`}</div><UploadButton /></div>
    }
    else {
      return (<div className='text-green-500'>Operación Exitosa<div className='font-semibold text-black'>{`(${file.type})`}</div><UploadButton /></div>)
    }
  }


  return (
    <tr className=''>
      <td className='w-1/12 p-2 text-center border-b-2 border-gray-50'>
        <div className='flex'>
          <button className='text-2xl text-red-500' onClick={() => {
            if (status.status != UPLOADING) {
              removeItem(ord)
            } else {
              toast.current.show({ severity: 'warn', summary: 'Accion negada', detail: 'Cancele la subida del archivo actual' });
            }
          }}><BsFillTrashFill /></button>
          <InputText id="username4" className='h-8 w-12' value={orden} onChange={(e) => setOrden(e.target.value)} />
        </div>
      </td>
      <td className='w-3/12 p-2 border-b-2 border-gray-50'>
        {/*  {`${file.name}`} - <span className='font-bold'>{`${(file.size / 1024000).toFixed(3)} MB`}</span> */}
        <div className='p-3'>
          {
            ".mp4".includes(fileName.extension) &&
            <span className="p-float-label my-6">
              <InputText id="username1" className='h-8 w-full' value={nombreDocument} onChange={(e) => setNombreDocument(e.target.value)} />
              <label htmlFor="username1" className='font-bold text-pantone-325'>Nombre</label>
            </span>
          }
          {
            ".pdf".includes(fileName.extension) &&
            <>
              <span className="p-float-label my-6">
                <InputText id="username1" className='h-8 w-full' value={nombreDocument} onChange={(e) => setNombreDocument(e.target.value)} />
                <label htmlFor="username1" className='font-bold text-pantone-325'>Nombre</label>
              </span>
              <span className="p-float-label my-6">
                <InputText id="username2" className='h-8 w-full' value={firstCode} onChange={(e) => setFirstCode(e.target.value)} />
                <label htmlFor="username2" className='font-bold text-pantone-325'>Codigo Primario</label>
              </span>
              <span className="p-float-label my-6">
                <InputText id="username3" className='h-8 w-full' value={secondCode} onChange={(e) => setSecondCode(e.target.value)} />
                <label htmlFor="username3" className='font-bold text-pantone-325'>Codigo Secundario</label>
              </span>
            </>
          }
        </div>
      </td>
      <td className='w-1/12 p-2 text-center border-b-2 border-gray-50'>
        <Select
          className="z-20"
          options={rev_s}
          value={version}
          onChange={(option) => setVersion(option)}
          getOptionLabel={(option) => option.name}
          getOptionValue={(option) => option.value}
          placeholder="Seleccione la revisión del documento"
          noOptionsMessage={() => ("Sin Opciones")} />
      </td>
      <td className='w-3/12 p-2 text-center border-b-2 border-gray-50'>
        <DocumentStatus />
      </td>
    </tr>
  )
}

export default RowFileUpload