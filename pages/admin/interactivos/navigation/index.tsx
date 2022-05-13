import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { FilesStructure, IconStructure, LevelEstructure } from 'types/UsefullTypes';
import { getAllIcons, getBreadCrum, updateTypeFolder } from 'api/FetchData/rest/FilesFetch';
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_PLANTA_VIRTUAL, TIPO_SHARE_POINT, TIPO_SISTEMA_EVALUACION, TIPO_TROUBLESHOOTING } from 'types/FolderTypes';
import { Toast } from 'primereact/toast';
import MainMenu from 'components/layouts/menus/mainMenu';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import { getLevelById, getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import FolderItems from 'components/planosInteractivos/navigation/FolderItems';
import { InteractivoBreadcrumb } from 'components/elements/breadcrumb/Breadcrumb';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { LEVEL_ROOT_ID } from 'types/Constantes';
import InteractivoTitle from 'components/navigation/InteractivoTitle';
import ModalCreateFile from 'components/navigation/files/ModalCreateFile';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { createFile, deleteFileById } from 'api/FetchData/files/FileService';
import ModalDelete from 'components/elements/modals/ModalDelete';
import ModalEditFile from 'components/navigation/files/ModalEditFile';

const folderTypes = [
  { name: "Carpeta Contendedora de Documentos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA },
  { name: "Carpeta Contendedora de Videos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS },
  //  { name: "Caperta SharePoint", id: TIPO_SHARE_POINT },
  //  { name: "Carpeta Evaluaciones", id: TIPO_SISTEMA_EVALUACION },
  { name: "Carpeta Despiece Interactivo", id: TIPO_INTERACTIVO },
  { name: "Carpeta Plano PFD's", id: TIPO_PFD },
  { name: "Carpeta Plano PID's", id: TIPO_PIDS },
  // { name: "Carpeta TroubleShooting", id: TIPO_TROUBLESHOOTING },
  { name: "Carpeta Plantas Virtuales", id: TIPO_PLANTA_VIRTUAL }
]
export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;

  const getIconsAndMainLevelAndBread = (accessToken: any) => {
    const requestIcon = getAllIcons(accessToken);
    const getMainLevel = getMainLevelData(accessToken);
    const getBread = getBreadCrum(null, 1, accessToken);
    return Promise.all([requestIcon, getMainLevel, getBread]);
  }

  const getIconsAndLevelIdAndBread = (accessToken: any, queryID: any) => {
    const requestIcon = getAllIcons(accessToken);
    const getLevel = getLevelById(queryID, accessToken);
    const getBread = getBreadCrum(queryID, 1, accessToken);
    return Promise.all([requestIcon, getLevel, getBread]);
  }

  const session = await getServerSession(context, authOptions);
  if (session) {
    let dataSend;
    let breadcrumb;
    let icons;

    if (!queryID) {
      const [requestIcon, res, request] = await getIconsAndMainLevelAndBread(session.accessToken);
      icons = requestIcon.data?.data;
      dataSend = res.data;
      breadcrumb = request.data;
    } else {
      try {
        const [requestIcon, res, request] = await getIconsAndLevelIdAndBread(session.accessToken, queryID);
        icons = requestIcon.data?.data;
        dataSend = res.data;
        breadcrumb = request.data;
      } catch {

        const [requestIcon, res, request] = await getIconsAndMainLevelAndBread(session.accessToken);
        icons = requestIcon.data?.data;
        dataSend = res.data;
        breadcrumb = request.data;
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
  const fileEmpty: any = {
    name: "",
    documentType: ""
  };
  //Control
  const { session, router } = useCustomSession('login')

  //Información para el usuario
  const [levelData, setLevelData] = useState<LevelEstructure>(data);
  const [breadcrumLvel, setBreadcrumLvel] = useState<any[]>(breadcrumb);
  const [listIcon, setListIcon] = useState<IconStructure[]>();

  //Flags - Controladores de Eventos
  const toastOk = useRef<any>(null);

  //Información Recabada por el Usuario
  const [currentFile, setCurrentFile] = useState<FilesStructure>(fileEmpty);
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleEdit, setVisibleEdit] = useState(false);

  useEffect(() => {
    setBreadcrumLvel(breadcrumb)
    setLevelData(data);
    setListIcon(icons);
  }, [data])


  const updateFiles = async () => {
    let dataSend;
    if (router.query.id) {
      const res = await getLevelById(router.query.id, session?.accessToken);
      dataSend = res.data;
    } else {
      const res = await getMainLevelData(session?.accessToken);
      dataSend = res.data;
    }
    setLevelData(dataSend.data[0])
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

  const editDataFile = async (id: any, body: any) => {
    try {
      setStateLoading(true);
      const request = await updateTypeFolder(id, body, session?.accessToken);
      await updateFiles();
      toastOk.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });

    } catch (err) {
      toastOk.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
    } finally {
      setStateLoading(false);
      setVisibleDelete(false);
      setVisibleEdit(false);
    }
  }

  return (
    <>
      <div className="bg-white dark:bg-dark-option-general">
        <Toast ref={toastOk} position="top-right" />
        <CustomSpinner state={stateLoading} />
        <ModalCreateFile
          visible={visibleCreate}
          saveData={saveDataFile}
          close={() => setVisibleCreate(false)}
        />
        <ModalEditFile
          currentFile={currentFile}
          visible={visibleEdit}
          close={() => setVisibleEdit(false)}
          icons={icons}
          editData={editDataFile}
          folderTypes={folderTypes}
        />
        <ModalDelete
          item={currentFile}
          itemLabel={'name'}
          deleteData={deleteDataFile}
          visible={visibleDelete}
          close={() => setVisibleDelete(false)}
        />
        <div className='px-4 mx-4'>
          <InteractivoTitle title="Interactivo" onClick={() => setVisibleCreate(true)} />
          <div className='my-2 mb-3'>
            {levelData.id != LEVEL_ROOT_ID && <CustomButtonBack />}
            <InteractivoBreadcrumb breadcrumb={breadcrumLvel} />
          </div>
        </div>
      </div>
      <div className='overflow-y-auto '>
        <div className='flex flex-wrap px-3 mx-3'>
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
                      setVisibleEdit(true);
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

        </div>

      </div>
    </>
  )
}


Equipos.layout = MainMenu;
Equipos.key = 9;
export default Equipos;
