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
import FolderItems from 'components/admin/interactivos/utils/FolderItems';
import { InteractivoBreadcrumb } from 'components/elements/breadcrumb/Breadcrumb';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { LEVEL_ROOT_ID } from 'types/Constantes';
import InteractivoTitle from 'components/admin/interactivos/InteractivoTitle';
import ModalCreateFile from 'components/admin/interactivos/files/ModalCreateFile';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { createFile, deleteFileById } from 'api/FetchData/files/FileService';
import ModalDelete from 'components/elements/modals/ModalDelete';
import ModalEditFile from 'components/admin/interactivos/files/ModalEditFile';
import LevelItem from 'components/admin/interactivos/utils/LevelItem';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';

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
  const getPropsData = async (session: any) => {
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

  const session = await getServerSession(context, authOptions);
  if (session) {
    let pathname = context.resolvedUrl;
    if (hasPermissionRole(pathname, session.rol)) {
      return getPropsData(session);
    } else {
      return redirectError403();
    }
  }
  else {
    return {
      redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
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
  const toast = useRef<any>(null);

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

  const toastOk = () => {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 2000 });
  }
  const errorResponse = (message: any) => {
    setStateLoading(false);
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };

  const saveDataFile = async (formData: any) => {
    setStateLoading(true);
    let data = { ...formData, level_id: levelData.id };
    const responseOk = await createFile(data, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await updateFiles();
      toastOk();
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }

  const deleteDataFile = async () => {
    setStateLoading(true);

    const responseOk = await deleteFileById(currentFile.id, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await updateFiles();
      toastOk();
      setStateLoading(false);
      setVisibleDelete(false);
    }

  }

  const editDataFile = async (id: any, body: any) => {
    try {
      setStateLoading(true);
      const request = await updateTypeFolder(id, body, session?.accessToken);
      await updateFiles();
      toastOk();

    } catch (err) {
      toast.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
    } finally {
      setStateLoading(false);
      setVisibleDelete(false);
      setVisibleEdit(false);
    }
  }

  return (
    <>
      <div className="bg-white dark:bg-dark-option-general">
        <Toast ref={toast} position="top-right" />
        <CustomSpinner state={stateLoading} />
        <ModalCreateFile
          visible={visibleCreate}
          saveData={saveDataFile}
          close={() => setVisibleCreate(false)}
          folderTypes={folderTypes}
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
            {breadcrumLvel.length > 1 && <CustomButtonBack />}
            <InteractivoBreadcrumb breadcrumb={breadcrumLvel} />
          </div>
        </div>
      </div>
      <div className='overflow-y-auto h-full'>
        <div className='flex flex-wrap px-3 mx-3'>
          {
            levelData?.levels.map((level: LevelEstructure) => {
              return <LevelItem key={level.id} level={level} />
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
                <FolderItems key={file.id} file={file} items={items} tipos={folderTypes} />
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
