import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import PageWithLayoutType from '../../types/pageWithLayout';
import { getSession, useSession } from 'next-auth/client';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getLevelById, getMainLevelData, mainLevel } from '../../api/FetchData/rest/LevelsFetch'
import { BreadcrumbStructure, FilesStructure, LevelEstructure } from 'types/UsefullTypes';
import { getBreadCrum, updateTypeFolder } from 'api/FetchData/rest/FilesFetch';
import { Dialog } from 'primereact/dialog';
import Select from 'react-select';
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_SHARE_POINT, TIPO_SISTEMA_EVALUACION, TIPO_TROUBLESHOOTING } from 'types/FolderTypes';
import FolderRowView from 'components/equipments/FolderRowView';
import { Toast } from 'primereact/toast';
import MainMenu from 'components/layouts/menus/mainMenu';

const folderTypes = [
  { name: "Carpeta Contendedora de Documentos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA },
  { name: "Carpeta Contendedora de Videos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA },
  { name: "Caperta SharePoint", id: TIPO_SHARE_POINT },
  { name: "Carpeta Evaluaciones", id: TIPO_SISTEMA_EVALUACION },
  { name: "Carpeta Despiece Interactivo", id: TIPO_INTERACTIVO },
  { name: "Carpeta Plano PFD's", id: TIPO_PFD },
  { name: "Carpeta Plano PID's", id: TIPO_PIDS },
  { name: "Carpeta TroubleShooting", id: TIPO_TROUBLESHOOTING }
]
export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getSession(context);
  if (session) {
    let dataSend;
    let breadcrumb;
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

const Equipos: React.FunctionComponent = ({ data, breadcrumb }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [session, loading] = useSession();
  const toastOk = useRef<any>(null);
  const [levelData, setLevelData] = useState<LevelEstructure>(data);
  const [displayUpdate, setDisplayUpdate] = useState(false);
  const [currentFile, setCurrentFile] = useState<FilesStructure>();
  const [tipoFolder, setTipoFolder] = useState<any>();
  const [breadcrumLvel, setBreadcrumLvel] = useState<BreadcrumbStructure[]>(breadcrumb);

  useEffect(() => {
    if (!session) {
      if (!loading) {
        router.push('/login');
      }
    }
    setBreadcrumLvel(breadcrumb)
    setLevelData(data);
  }, [loading, data])
  if (typeof window !== "undefined" && loading) return null;

  const updateFolderRequest = async () => {
    let body: any = {
      name: currentFile?.name,
      slug: currentFile?.slug,
      icon_url: currentFile?.icon_url,
      have_question: currentFile?.have_questions,
      documentType: tipoFolder.id,
    }
    if (tipoFolder.id == TIPO_DOCUMENTO_CARPETA_CONTENEDORA) {
      if (tipoFolder.name == "Carpeta Contendedora de Videos")
        body = { ...body, is_pdf: 0, is_video: 1 }
      else
        body = { ...body, is_pdf: 1, is_video: 0 }
    }
    const request = await updateTypeFolder(currentFile?.id, body, session?.accessToken);
    const resp = await request.data;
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



  return (
    <div className="bg-white dark:bg-dark-option-general">
      <Toast ref={toastOk} position="top-right" />
      <Dialog header="Actualizar Tipo de Carpeta" visible={displayUpdate} className='w-11/12 md:w-3/6 xl:2/5 h-4/6 m-5' onHide={() => setDisplayUpdate(false)}>
        <div className='space-y-3'>
          <div>Carpeta Seleccionada: {currentFile?.name}</div>
          <div>Tipo Actual: <span className='font-semibold'>{folderTypes.find(elem => elem.id == currentFile?.documentType)?.name} </span></div>
          <div>
            <Select
              className="z-20"
              options={folderTypes}
              onChange={(option) => setTipoFolder(option)}
              getOptionLabel={(option) => option.name}
              getOptionValue={(option) => option.name}
              placeholder="Seleccione el Tipo de carpeta nuevo"
              noOptionsMessage={() => (<div> No se encontraro resultados </div>)} />
          </div>
          <div className='flex m-3 p-3 absolute bottom-0 right-0'>
            <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-1 m-2'
              onClick={async () => {
                setTipoFolder(null);
                try {
                  await updateFolderRequest();
                  toastOk.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });
                  await updateFiles();
                } catch (err) {
                  toastOk.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
                } finally {
                  setDisplayUpdate(false);
                }
              }} >
              Actualizar
            </button>
            <button className='text-white bg-red-500 rounded-md hover:bg-red-600 p-1 m-2'
              onClick={() => {
                setTipoFolder(null);
                setDisplayUpdate(false);
              }}>Cancelar</button>
          </div>
        </div>
      </Dialog>
      <div className='p-5 mx-5'>
        <div>
          <div className='text-3xl dark:text-white text-black font-bold'>Equipos</div>
          <div className='w-full h-1 dark:bg-white bg-gray-900'></div>
        </div>
        <div className='my-2'>
          {
            levelData.id == 6 ?
              null :
              <button className='bg-blue-700 p-1 rounded-md' onClick={router.back}>
                <i className='pi pi-chevron-left text-white' /><span className='text-white'>Atras</span>
              </button>
          }
          <div className='text-black dark:text-white mt-2'>
            {
              breadcrumLvel?.map((step: BreadcrumbStructure) => {
                return (
                  <span className='hover:bg-gray-300' onClick={() => {
                    router.push({
                      pathname: '/equipments',
                      query: { id: step.id }
                    })
                  }}>{step.name} <i className='pi pi-chevron-right'></i></span>
                )
              })
            }
            <span>{levelData?.name} <i className='pi pi-chevron-right'></i></span>
          </div>
        </div>
        <div className='flex flex-wrap p-1'>
          {
            levelData?.levels.map((level: LevelEstructure) => {
              return (
                <div className='relative w-48 h-48 border border-gray-300 bg-gray-100 rounded-lg mx-2 my-2 active:border-blue-500 dark:border-white dark:bg-gray-400'
                  onDoubleClick={() => {
                    router.push({
                      pathname: '/equipments',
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
                  items: [
                    {
                      label: 'Actualizar Tipo',
                      icon: 'pi pi-refresh',
                      command: () => {
                        setCurrentFile(file);
                        setDisplayUpdate(true);
                      }
                    },
                  ]
                }
              ]
              return (
                <FolderRowView file={file} items={items} tipos={folderTypes} />
              )
            })
          }

        </div>

      </div>
    </div>
  )
}


(Equipos as PageWithLayoutType).layout = MainMenu;
export default Equipos;
