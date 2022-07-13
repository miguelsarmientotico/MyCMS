import React, { useEffect, useRef, useState } from 'react';
import { FilesStructure, IconStructure, LevelEstructure } from 'types/UsefullTypes';
import { updateTypeFolder } from 'api/FetchData/rest/FilesFetch';
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS, TIPO_INSTRUCTIVOS_OPERACIONEALES, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_PLANTA_VIRTUAL, TIPO_SHARE_POINT, TIPO_SISTEMA_EVALUACION, TIPO_TROUBLESHOOTING } from 'types/FolderTypes';
import { Toast } from 'primereact/toast';
import useCustomSession from 'hooks/useCustomSession';
import { getLevelById, getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import { InteractivoBreadcrumb } from 'components/elements/breadcrumb/Breadcrumb';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import InteractivoTitle from 'components/admin/interactivos/utils/InteractivoTitle';
import ModalCreateFile from 'components/admin/interactivos/modals/ModalCreateFile';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { createFile, deleteFileById, updateFileById } from 'api/FetchData/files/FileService';
import ModalDelete from 'components/elements/modals/ModalDelete';
import ModalEditFile from 'components/admin/interactivos/modals/ModalEditFile';
import LevelList from './utils/LevelList';
import FileList from './utils/FileList';


const folderTypes = [
  { name: "Carpeta Contendedora de Documentos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA },
  { name: "Carpeta Contendedora de Videos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS },
  //  { name: "Caperta SharePoint", id: TIPO_SHARE_POINT },
  //  { name: "Carpeta Evaluaciones", id: TIPO_SISTEMA_EVALUACION },
  { name: "Carpeta Despiece Interactivo", id: TIPO_INTERACTIVO },
  { name: "Carpeta Plano PFD's", id: TIPO_PFD },
  { name: "Carpeta Plano PID's", id: TIPO_PIDS },
  // { name: "Carpeta TroubleShooting", id: TIPO_TROUBLESHOOTING },
  { name: "Carpeta Plantas Virtuales", id: TIPO_PLANTA_VIRTUAL },
  { name: "Instructivos Operacionales Interactivas", id: TIPO_INSTRUCTIVOS_OPERACIONEALES }
]


interface PropsInteractivosNavigationManager {
  data: any;
  breadcrumb: any;
  icons: any;
}
const InteractivosNavigationManager = ({ data, breadcrumb, icons }: PropsInteractivosNavigationManager) => {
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
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 1500 });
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

    setStateLoading(true);
    const responseOk = await updateFileById(id, body, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await updateFiles();
      toastOk();
      setStateLoading(false);
      setVisibleEdit(false);
    }

  }

  const openEdit = (file: FilesStructure) => {
    setCurrentFile(file);
    setVisibleEdit(true);
  }

  const openDelete = (file: FilesStructure) => {
    setCurrentFile(file);
    setVisibleDelete(true);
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
          icons={listIcon}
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
          <LevelList levels={levelData.levels} />
          <FileList files={levelData.files}
            openDelete={openDelete}
            openEdit={openEdit} />
        </div>
      </div>
    </>
  )
}

export default InteractivosNavigationManager;
