import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { BreadcrumbStructure, FilesStructure, IconStructure, LevelEstructure } from 'types/UsefullTypes';
import { getAllIcons, getBreadCrum, updateTypeFolder } from 'api/FetchData/rest/FilesFetch';
import { Dialog } from 'primereact/dialog';
import Select from 'react-select';
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_PLANTA_VIRTUAL, TIPO_SHARE_POINT, TIPO_SISTEMA_EVALUACION, TIPO_TROUBLESHOOTING } from 'types/FolderTypes';
import FolderRowView from 'components/equipments/FolderRowView';
import { Toast } from 'primereact/toast';
import MainMenu from 'components/layouts/menus/mainMenu';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import { getLevelById, getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import { Tooltip } from 'primereact/tooltip';
import * as Yup from 'yup'
import FolderItems from 'components/planosInteractivos/navigation/FolderItems';
import { InputText } from 'primereact/inputtext';
import { useFormik } from 'formik';
import { HeaderHr, HeaderTitle, InteractivoBreadcrumb } from 'components/elements/breadcrumb/Breadcrumb';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { LEVEL_ROOT_ID } from 'types/Constantes';
import { PlusIcon } from '@heroicons/react/outline';
import InteractivoTitle from 'components/navigation/InteractivoTitle';
import ModalCreateFile from 'components/navigation/ModalCreateFile';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { createFile, deleteFileById } from 'api/FetchData/files/FileService';
import ModalDelete from 'components/elements/modals/ModalDelete';

const folderTypes = [
  { name: "Carpeta Contendedora de Documentos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA },
  { name: "Carpeta Contendedora de Videos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS },
  { name: "Caperta SharePoint", id: TIPO_SHARE_POINT },
  { name: "Carpeta Evaluaciones", id: TIPO_SISTEMA_EVALUACION },
  { name: "Carpeta Despiece Interactivo", id: TIPO_INTERACTIVO },
  { name: "Carpeta Plano PFD's", id: TIPO_PFD },
  { name: "Carpeta Plano PID's", id: TIPO_PIDS },
  { name: "Carpeta TroubleShooting", id: TIPO_TROUBLESHOOTING },
  { name: "Carpeta Plantas Virtuales", id: TIPO_PLANTA_VIRTUAL }
]
export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session) {
    let dataSend;
    let breadcrumb;

    const requestIcon = await getAllIcons(session.accessToken);
    const icons = await requestIcon.data?.data;

    if (!queryID) {
      const res = await getMainLevelData(session.accessToken);
      dataSend = await res.data;
      const request = await getBreadCrum(null, 1, session.accessToken)
      breadcrumb = await request.data;
    } else {
      try {
        const res = await getLevelById(queryID, session.accessToken);
        dataSend = await res.data;
        const request = await getBreadCrum(queryID, 1, session.accessToken)
        breadcrumb = await request.data;
      } catch {
        const res = await getMainLevelData(session.accessToken);
        dataSend = await res.data;
        const request = await getBreadCrum(null, 1, session.accessToken)
        breadcrumb = await request.data;
      }
    }
    return {
      props: {
        data: dataSend.data[0],
        breadcrumb: breadcrumb.data,
        icons,
        session,
        origin: 1
      }
    }
  }
  else {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }
}

const Equipos = ({ data, breadcrumb, icons }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const fileEmpty:any = {
    name:"",
    documentType:""
  };
  //Control
  const { session, router } = useCustomSession('login')

  //Información para el usuario
  const [levelData, setLevelData] = useState<LevelEstructure>(data);
  const [breadcrumLvel, setBreadcrumLvel] = useState<any[]>(breadcrumb);
  const [listIcon, setListIcon] = useState<IconStructure[]>();

  //Flags - Controladores de Eventos
  const toastOk = useRef<any>(null);
  const [displayUpdate, setDisplayUpdate] = useState(false);
  const [displayIconsUpdate, setdisplayIconsUpdate] = useState(false);

  //Información Recabada por el Usuario
  const [currentFile, setCurrentFile] = useState<FilesStructure>(fileEmpty);
  const [tipoFolder, setTipoFolder] = useState<any>();
  const [iconFocus, setIconFocus] = useState<IconStructure>();
  const [urlIcon, setUrlIcon] = useState<string>();

  const [orden, setOrden] = useState<string>();
  const [description, setDescription] = useState<string>();

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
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
    onSubmit: async (values) => {
      try {
        await updateFolderRequest();
        toastOk.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });
        setDisplayUpdate(false);
        setIconFocus(undefined);
      } catch (err) {
        toastOk.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
      } finally {
        await updateFiles();
      }
    }
  })

  const [visibleDelete, setVisibleDelete] = useState(false);


  useEffect(() => {
    setBreadcrumLvel(breadcrumb)
    setLevelData(data);
    setListIcon(icons);
  }, [data])

  const getFolderType = (file: FilesStructure) => {
    let type = folderTypes.find(element => element.id == file.documentType);
    if (type?.id == TIPO_DOCUMENTO_CARPETA_CONTENEDORA) {
      if (file.is_pdf == false && file.is_video == true)
        type = { name: "Carpeta Contendedora de Videos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS }
    }
    return type;
  }

  const updateFolderRequest = async () => {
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
      const request = await updateTypeFolder(currentFile?.id, body, session?.accessToken);
      const resp = await request.data;
    }

  }

  const updateFiles = async () => {
    let dataSend;
    if (router.query.id) {
      const res = await getLevelById(router.query.id, session?.accessToken);
      dataSend = await res.data;
    } else {
      const res = await getMainLevelData(session?.accessToken);
      dataSend = await res.data;
    }
    setLevelData(dataSend.data[0])
  }

  const footerIconSelection = () => {
    return (
      <div className='flex justify-end my-2'>
        <button className='rounded border-2 border-gray-900 p-1' onClick={() => {
          setUrlIcon(iconFocus?.url);
          setdisplayIconsUpdate(false);
        }}>Seleccionar</button>
        <button className='rounded border-2 border-red-600 p-1 bg-red-500 text-white' onClick={() => {
          setdisplayIconsUpdate(false);
        }}>Cancelar</button>
      </div>
    )
  }

  const footerUpdateFolder = () => {
    return (
      <form onSubmit={formik.handleSubmit}>
        <div className='flex m-3 p-3 absolute bottom-0 right-0'>
          <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-1 m-2'>
            Actualizar
          </button>
          <div className='text-white bg-red-500 rounded-md hover:bg-red-600 p-1 m-2 cursor-pointer'
            onClick={() => {
              setTipoFolder(null);
              setDisplayUpdate(false);
              setIconFocus(undefined);
            }}>Cancelar</div>
        </div>
      </form>
    )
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
  const errorResponse = (message: any) => {
    setStateLoading(false);
    toastOk.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };
  const saveDataFile = async (formData: any) => {
    setStateLoading(true);
    const responseOk = await createFile(formData, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await updateFiles();
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }
  const deleteDataFile = async () => {
    setStateLoading(true);
    await deleteFileById(currentFile.id, session?.accessToken).catch(errorResponse);
    await updateFiles();
    setStateLoading(false);
    setVisibleDelete(false);

  }



  return (
    <div className="bg-white dark:bg-dark-option-general">
      <Toast ref={toastOk} position="top-right" />
      <CustomSpinner state={stateLoading} />
      <ModalCreateFile
                visible={visibleCreate}
                saveData={saveDataFile}
                close={()=>setVisibleCreate(false)}
              />

      <Dialog header="Actualizar Folder" visible={displayUpdate} className='w-11/12 md:w-3/6 xl:2/5 h-5/6 m-5' onHide={() => setDisplayUpdate(false)} footer={footerUpdateFolder}>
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
            <small id="orden-label" className="block text-gray-500">Orden de lo Folder.</small>
          </div>
          <div className=''>
            <button className='p-1 my-2 border-2 border-green-600 text-gray-900 rounded-md' onClick={() => { setdisplayIconsUpdate(true) }}>
              Cambiar Icono
            </button>
            <div className='relative h-32 w-32 bg-gray-100'>
              <Image src={urlIcon ? urlIcon : '/file/imagen.svg'} layout='fill' />
            </div>
          </div>
          <CustomFolderFields />

        </div>
      </Dialog>

      <Dialog header="Seleccionar Icono" footer={footerIconSelection} visible={displayIconsUpdate} className='w-11/12 md:w-3/6 xl:2/5 h-4/6 m-5' onHide={() => setdisplayIconsUpdate(false)}>
        <div className='p-3'>
          <div className='flex flex-wrap h-auto w-auto'>
            {
              icons.map((icon: any) => {
                if (icon.url) {
                  return (
                    <div className={`relative w-28 h-28 bg-gray-300 m-1 rounded-sm ${icon.id == iconFocus?.id ? 'border-2 border-blue-700' : ''}`} onClick={() => {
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
      </Dialog>

      <div className='p-5 mx-5'>

        <InteractivoTitle title="Interactivo" onClick={()=>setVisibleCreate(true)} />
        <div className='my-2 mb-5'>
          {levelData.id != LEVEL_ROOT_ID && <CustomButtonBack />}
          <InteractivoBreadcrumb breadcrumb={breadcrumLvel} />
        </div>

        <div className='flex flex-wrap p-1'>
          {
            levelData?.levels.map((level: LevelEstructure) => {
              return (
                <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 active:border-blue-500 dark:border-white dark:bg-gray-400 cursor-pointer ring-gray-300 hover:ring-2'
                  onDoubleClick={() => {
                    router.push({
                      pathname: '/admin/interactivos/navigation',
                      query: { id: level.id }
                    })
                  }}>
                  <div className='relative w-24 h-24 mx-auto'>
                    <Image src={"/folder/fDarkBlue.svg"} layout='fill' />
                  </div>
                  <div className='text-center w-48 p-2 dark:text-white'>{level.name}</div>
                </div>
              )
            })
          }
          {
            levelData?.files.map((file: FilesStructure) => {
              const items = [
                {
                  label: 'Opciones',
                  items: [{
                    label: 'Actualizar Tipo',
                    icon: 'pi pi-pencil',
                    command: () => {
                      setCurrentFile(file);
                      setDisplayUpdate(true);
                      setUrlIcon(file.icon_url);
                      setTipoFolder(getFolderType(file))
                      formik.setValues({
                        ...formik.values,
                        nameFolder: file.name,
                        orden: file.slug,
                        description: file.description
                      })

                    }
                  },
                  {
                    label: 'Eliminar',
                    icon: 'pi pi-trash',
                    command: () => {
                      setCurrentFile(file);
                      setVisibleDelete(true);
                    }
                  }]
                }
              ]
              return (
                <FolderItems file={file} items={items} tipos={folderTypes} />
              )
            })
          }
           <ModalDelete
                item={currentFile}
                itemLabel={'name'}
                deleteData={deleteDataFile}
                visible={visibleDelete}
                close={()=>setVisibleDelete(false)}
              />
        </div>

      </div>
    </div>
  )
}


Equipos.layout = MainMenu;
Equipos.key = 15;
export default Equipos;
