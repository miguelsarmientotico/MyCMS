import { Dialog } from 'primereact/dialog'
import React, { useEffect, useRef, useState } from 'react'
import { FilesStructure } from 'types/UsefullTypes'
import { ImCancelCircle } from "@react-icons/all-files/im/ImCancelCircle";
import { FaRegFilePdf } from '@react-icons/all-files/fa/FaRegFilePdf'
import { FaPhotoVideo } from '@react-icons/all-files/fa/FaPhotoVideo'
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import { useFormik } from 'formik';
import * as Yup from 'yup'
import { ImBoxRemove } from '@react-icons/all-files/im/ImBoxRemove';
import DropZoneMultiple from '../utils/DropZoneMultiple';
import { TIPO_DOCUMENTO_ARCHIVO, TIPO_DOCUMENTO_VIDEO } from 'types/FolderTypes';
import Select from 'react-select';
import { CANCEL_UPLOADING, ERROR_UPLOADING, READY_TO_UPLOAD, REV_A, REV_B, REV_C, UPLOADED_SUCCESSFULL, UPLOADING, UPLOADING_PAUSE } from 'types/Constantes';
import { ProgressBar } from 'primereact/progressbar';
import { MdPauseCircleFilled } from '@react-icons/all-files/md/MdPauseCircleFilled';
import { MdPlayCircleFilled } from '@react-icons/all-files/md/MdPlayCircleFilled';
import { MdCancel } from '@react-icons/all-files/md/MdCancel';
import Resumable from 'resumablejs';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { getFilesById } from 'api/FetchData/rest/FilesFetch';
import { BsFillTrashFill } from '@react-icons/all-files/bs/BsFillTrashFill';

interface UpdateFileProps {
  current: FilesStructure | undefined,
  visible: boolean,
  updateFunction: (body: any) => Promise<void>,
  close: React.Dispatch<React.SetStateAction<boolean>>,
  available: boolean,
  setAvailable: React.Dispatch<React.SetStateAction<boolean>>,
  toast: any,
  setFileView: React.Dispatch<React.SetStateAction<boolean>>,
  setFocusFolder: React.Dispatch<React.SetStateAction<FilesStructure | undefined>>,
}

interface OptionsVersion {
  value: number,
  name: string
}

const UpdateInfoFileModal = ({ current, visible, available, toast, setAvailable, updateFunction, close, setFileView, setFocusFolder }: UpdateFileProps) => {
  const session = useGetCustomSession();
  const [errors, setErrors] = useState<string[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [progressL, setProgressL] = useState(0);
  const [statusUploading, setStatusUploading] = useState<number>(READY_TO_UPLOAD);
  const uploader = useRef<null | Resumable>(null);
  const [revision, setRevision] = useState<any>({ value: 1, name: "Revisión A" });
  const [revisiones, setRevisiones] = useState<OptionsVersion[]>([{ name: "Revisión A", value: 1 }, { name: "Revisión B", value: 2 }, { name: "Revisión C", value: 3 }])
  const [fileInfo, setFileInfo] = useState<FilesStructure>();



  const formik = useFormik({
    initialValues: {
      name: '',
      orden: '',
      cod_primario: '',
      cod_secundario: '',
    }, onSubmit: () => {

    },
    validationSchema: Yup.object({
      name: Yup.string()
        .required("Este campo no puede ser vacio")
        .min(2, "El nombre debe contener al menos 2 caracteres"),
    })
  })

  const closeModalAndClean = () => {
    if (available) {
      close(false);
      formik.resetForm();
      setErrors([]);
      setFiles([]);
      setStatusUploading(READY_TO_UPLOAD)
    } else {
      toast.current.show({ severity: 'warn', summary: 'Accion negada', detail: 'Cancele la descarga de los archivos para cerrar' });
    }
  }

  const footerContent = () => {
    return (
      <div className='flex justify-end'>
        <div className='justify-end'>
          <div className='flex'>
            <button className='flex items-center bg-green-500 text-white p-2 mx-1 rounded' onClick={async () => {
              if (available) {
                let body = null;
                if (current?.documentType == TIPO_DOCUMENTO_ARCHIVO) {
                  body = {
                    description: formik.values.name,
                    code_primary: formik.values.cod_primario,
                    code_secondary: formik.values.cod_secundario,
                    slug: formik.values.orden
                  }
                } else {
                  body = {
                    tag: formik.values.name,
                    slug: formik.values.orden
                  }
                }
                await updateFunction(body);
              } else {
                toast.current.show({ severity: 'warn', summary: 'Accion en proceso', detail: 'Espere o cancele la carga del documento' });
              }
            }} >
              Actualizar
            </button>
            <button className='flex items-center bg-red-500 text-white p-2 mx-1 rounded' onClick={() => { closeModalAndClean() }} >
              <ImCancelCircle />Cerrar
            </button>
          </div>
        </div>
      </div>
    )
  }
  const getDocumentInfo = async () => {
    const request = await getFilesById(current?.id, session?.accessToken);
    const resp = await request.data;
    let infoFile: FilesStructure = resp.data[0];
    setFileInfo(infoFile);

    if (infoFile.historicals && infoFile.historicals.length > 0) {

      switch (infoFile.historicals[infoFile.historicals.length - 1].revision) {
        case 1: {
          let options = [{ name: "Revisión A", value: 1 }, { name: "Revisión B", value: 2 }, { name: "Revisión C", value: 3 }]
          setRevisiones(options)
          setRevision(options[0])
          break;
        }
        case 2: {
          let options = [{ name: "Revisión B", value: 2 }, { name: "Revisión C", value: 3 }]
          setRevisiones(options)
          setRevision(options[0])
          break;
        }
        case 3: {
          let options = [{ name: "Revisión C", value: 3 }]
          setRevisiones(options)
          setRevision(options[0])
          break;
        }

        default:
          break;
      }
    }
  }

  useEffect(() => {
    if (visible) {
      formik.setValues({
        ...formik.values,
        name: `${current?.documentType == TIPO_DOCUMENTO_ARCHIVO ? current?.description : current?.tag}`,
        orden: `${current?.slug}`,
        cod_primario: current?.code_primary ? current?.code_primary : '',
        cod_secundario: current?.code_secondary ? current?.code_secondary : ''
      })
      getDocumentInfo();
    }
  }, [visible])

  const updateDocumentRevision = async (file: File) => {
    let resumable: Resumable | null = null;
    resumable = new Resumable({
      target: `${process.env.apiURL}/historical/store`,
      query: {
        _token: '{{ csrf_token() }}',
        file_id: current?.id,
        revision: revision.value,
      },// CSRF token
      fileType: ['pdf', 'mp4'],
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${session?.accessToken}`
      },
      testChunks: false,
      maxChunkRetries: 5
    });

    resumable.on('fileAdded', function (file: any) { // trigger when file picked
      //showProgress();
      resumable?.upload() // to actually start uploading.
    });

    resumable.on('fileProgress', function (file: any) { // trigger when file progress update
      setProgressL(parseInt((file.progress() * 100).toFixed(2)))
    });

    resumable.on('pause', () => {
      setStatusUploading(UPLOADING_PAUSE);
      if (available) {
        setAvailable(false)
      }
    })

    resumable.on('uploadStart', () => {
      setStatusUploading(UPLOADING);
      if (available) {
        setAvailable(false)
      }
    })

    resumable.on('fileSuccess', () => {
      setStatusUploading(UPLOADED_SUCCESSFULL)
      setAvailable(true);
    })


    resumable.on('fileError', function (file, response) { // trigger when there is any error
      /* alert('file uploading error.') */
      setStatusUploading(ERROR_UPLOADING)
      if (!available) {
        setAvailable(true);
      }
    });

    resumable.on('cancel', () => {
      setStatusUploading(CANCEL_UPLOADING)
      if (!available) {
        setAvailable(true);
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
      <button className='flex mx-auto items-center bg-gray-50 text-green-500 p-1 rounded border-2 border-gray-900' onClick={() => {
        updateDocumentRevision(files[0])
      }} >
        <ImBoxRemove />
      </button>
    )
  }

  const DocumentStatus = () => {
    if (statusUploading == READY_TO_UPLOAD) {
      return (
        <div className='flex flex-col justify-center'>
          <UploadButton />
        </div>
      )
    } else if (statusUploading == UPLOADING || statusUploading == UPLOADING_PAUSE) {
      return (
        <div className='flex'>
          <ProgressBar value={progressL} className="w-48" />
          {
            statusUploading == UPLOADING &&
            <button onClick={() => {
              uploader.current?.pause();
              setStatusUploading(UPLOADING_PAUSE);
            }}>
              <MdPauseCircleFilled className='text-2xl text-yellow-500' />
            </button>
          }
          {
            statusUploading == UPLOADING_PAUSE &&
            <button onClick={() => {
              uploader.current?.upload();
              setStatusUploading(UPLOADING)
            }}>
              <MdPlayCircleFilled className='text-2xl text-green-500' />
            </button>
          }
          <button onClick={() => { uploader.current?.cancel() }}>
            <MdCancel className='text-2xl text-red-500' />
          </button>
        </div>
      )
    } else if (statusUploading == CANCEL_UPLOADING) {
      return <div className='text-red-500'>Operación Cancelada<UploadButton /></div>
    } else if (statusUploading == ERROR_UPLOADING) {
      return <div className='text-red-500'>Error en la Operación<UploadButton /></div>
    }
    else {
      return (<div className='text-green-500'>Operación Exitosa<UploadButton /></div>)
    }
  }

  return (
    <Dialog visible={visible} onHide={() => { closeModalAndClean() }} header={"Actualizar Documento"} className="w-w90 h-10/12 md:w-w80 xl:w-w50 overflow-y-auto" footer={footerContent}>
      <div className=''>
        <CustomInput
          label="Nombre"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.name && formik.touched.name}
          errors={formik.errors.name}
          help={"Ingresa el nombre del Folder."}
        />
        {current?.documentType == TIPO_DOCUMENTO_ARCHIVO && <CustomInput
          label="Codigo Primario"
          name="cod_primario"
          value={formik.values.cod_primario}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.cod_primario && formik.touched.cod_primario}
          errors={formik.errors.cod_primario}
          help={"Ingresa el codigo del documento."} />}

        {current?.documentType == TIPO_DOCUMENTO_ARCHIVO && <CustomInput
          label="Codigo Secundario"
          name="cod_secundario"
          value={formik.values.cod_secundario}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.cod_secundario && formik.touched.cod_secundario}
          errors={formik.errors.cod_secundario}
          help={"Ingresa el nombre del Folder."} />}

        <div className='w-1/4'>
          <CustomInput
            label="Orden"
            name="orden"
            value={formik.values.orden}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touchedError={formik.errors.orden && formik.touched.orden}
            errors={formik.errors.orden} />
        </div>
        <div className='mt-5'>
          <div className='font-bold'>Revisiones </div>
          {
            fileInfo?.historicals?.map((history) => {
              return (
                <div className='flex cursor-pointer' onClick={() => {
                  setFileView(true)
                  setFocusFolder({
                    ...fileInfo,
                    file_url: history.file_url
                  })
                }}>
                  {fileInfo.documentType == TIPO_DOCUMENTO_ARCHIVO && <FaRegFilePdf className='text-red-500 text-2xl mx-4' />}
                  {fileInfo.documentType == TIPO_DOCUMENTO_VIDEO && <FaPhotoVideo className='text-blue-400 text-2xl mx-4' />}
                  <div className='w-8/12'>{fileInfo.description}</div>
                  <div className='mx-3'>
                    {history.revision == REV_A && "Revisión A"}
                    {history.revision == REV_B && "Revisión B"}
                    {history.revision == REV_C && "Revisión C"}
                  </div>
                </div>)
            })
          }

        </div>
        <div className='flex'>
          <div className='w-1/3'>
            <DropZoneMultiple
              errors={errors}
              files={files}
              format={current?.documentType == TIPO_DOCUMENTO_ARCHIVO ? ".pdf" : ".mp4"}
              setErrors={setErrors}
              setFiles={setFiles}
              size={1228800000}
              multiple={false}
            />
          </div>
          <div className='w-2/3 my-auto'>
            {
              files.length > 0 &&
              <div className='mt-3 flex'>
                <div className='flex'>
                  <FaRegFilePdf className='text-red-500 text-2xl mx-4' /> <span className='text-sm'>{files[0]?.name}</span>
                  <Select
                    className='mx-4 z-3000 w-48'
                    options={revisiones}
                    value={revision}
                    onChange={(option) => { setRevision(option) }}
                    getOptionLabel={(option) => option.name}
                    getOptionValue={(option) => option.value}
                    placeholder="Seleccione la revisión del documento"
                    noOptionsMessage={() => ("Sin Opciones")}
                  />
                  <DocumentStatus />
                </div>
                <button className='text-2xl text-red-500 ml-5' onClick={() => {
                  if (statusUploading == UPLOADING || statusUploading == UPLOADING_PAUSE) {
                    toast.current.show({ severity: 'warn', summary: 'Accion negada', detail: 'Cancele la subida del archivo actual' });
                  } else {
                    setFiles([])
                  }
                }}>
                  <BsFillTrashFill className='text-xl' /></button>
              </div>
            }
          </div>

        </div>
        <div className=''>
          {
            errors.map((err) => {
              return (
                <div className='text-red-400 flex items-center'> <ImCancelCircle className='text-red-500 mx-1' onClick={() => { setErrors([]) }} />{err}</div>
              )
            })
          }
        </div>
      </div>

    </Dialog>
  )
}

export default UpdateInfoFileModal