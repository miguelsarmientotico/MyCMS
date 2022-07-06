import { deleteFileById } from 'api/FetchData/files/FileService'
import { getFilesById, updateFileStoreData, updateTypeFolder } from 'api/FetchData/rest/FilesFetch'
import { deleteLevelInfoById, getLevelById, getMainLevelData, mainLevel, updateLevelInfoById } from 'api/FetchData/rest/LevelsFetch'
import ModalEditFile from 'components/admin/interactivos/modals/ModalEditFile'
//import ModalEditFile from 'components/admin/interactivos/files/ModalEditFile'
import ModalDelete from 'components/elements/modals/ModalDelete'
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner'
import PDFViewer from 'components/PDFViewer'
import { useGetCustomSession } from 'hooks/useCustomSession'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import { FILE_CONTENT, LEVEL_CONTENT } from 'types/Constantes'
import { TIPO_DOCUMENTO_ARCHIVO, TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS, TIPO_DOCUMENTO_VIDEO } from 'types/FolderTypes'
import { FilesStructure, IconStructure, LevelEstructure } from 'types/UsefullTypes'
import FileOptionBtn from '../buttons/FileOptionBtn'
import FolderOptionBtn from '../buttons/FolderOptionBtn'
import InteractiveOptionBtn from '../buttons/InteractiveOptionBtn'
import LevelOptionBtn from '../buttons/LevelOptionBtn'
import DisplayFileModal from '../modal/DisplayFileModal'
import LevelUpdateModal from '../modal/LevelUpdateModal'
import UpdateInfoFileModal from '../modal/UpdateInfoFileModal'

interface PropsLevelData {
  data: LevelEstructure,
  toast: any,
  icons: IconStructure[],
  setData: React.Dispatch<any>
}
const folderTypes = [
  { name: "Carpeta Contendedora de Documentos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA },
  { name: "Carpeta Contendedora de Videos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS }
]

const LevelData = ({ data, toast, icons, setData }: PropsLevelData) => {
  const router = useRouter();
  const session = useGetCustomSession();
  const [focusFolder, setFocusFolder] = useState<FilesStructure>();
  const [focusLevel, setFocusLevel] = useState<LevelEstructure>();

  const [availableToClose, setAvailableToClose] = useState(true);

  const [updateModalLevel, setUpdateModalLevel] = useState(false);
  const [deleteModalLevel, setDeleteModalLevel] = useState(false);

  const [updateModalFolder, setUpdateModalFolder] = useState(false);
  const [deleteModalFolder, setDeleteModalFolder] = useState(false);
  const [viewModalFile, setViewModalFile] = useState(false);
  const [updateModalFile, setUpdateModalFile] = useState(false);
  const [typeFolder, setTypeFolder] = useState("");

  const [loading, setloading] = useState(false);

  const goFolderContent = (id: any) => {
    router.push({
      pathname: "/admin/files/FileManager",
      query: { type: FILE_CONTENT, id: id }
    })
  }

  const goLevelContent = (id: any) => {
    router.push({
      pathname: "/admin/files/FileManager",
      query: { type: LEVEL_CONTENT, id: id }
    })
  }

  /* const refreshFolderContent = async () => {
    let request = await getFilesById(router.query.id, session?.accessToken);
    let payload = await request.data;
    setData(payload.data[0]);
  }
  const refreshLevelContent = async () => {
    if (router.query.id) {
      let request = await getLevelById(router.query.id, session?.accessToken);
      let payload = await request.data;
      setData(payload.data[0]);
    } else {
      let request = await getMainLevelData(session?.accessToken);
      let payload = await request.data;
      setData(payload.data[0]);
    }
  } */

  const refreshContent = async () => {
    if (router.query.type == FILE_CONTENT && router.query.id) {
      let request = await getFilesById(router.query.id, session?.accessToken);
      let payload = await request.data;
      setData(payload.data[0]);
    } else /* if (router.query.type == LEVEL_CONTENT ) */ {
      let request = await getLevelById(router.query.id ? router.query.id : mainLevel, session?.accessToken);
      let payload = await request.data;
      setData(payload.data[0]);
    }
  }

  const updateFolderOperation = async (id: any, body: any) => {
    try {
      setloading(true);
      const request = await updateTypeFolder(id, body, session?.accessToken);
      await refreshContent();
      toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });

    } catch (err) {
      toast.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
    } finally {
      setloading(false);
      setUpdateModalFolder(false);
    }
  }

  const updateFileOperation = async (body: any) => {
    try {
      setloading(true);
      const req = await updateFileStoreData(focusFolder?.id, body, session?.accessToken);
      await refreshContent();
      toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });

    } catch (err) {
      toast.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
    } finally {
      setloading(false);
      setUpdateModalFolder(false);
    }

  }

  const deleteFolderOperation = async (id: any) => {
    setloading(true);
    await deleteFileById(focusFolder?.id, session?.accessToken).catch((e) => {
      setloading(false);
      toast.current.show({ severity: 'error', summary: 'Error', detail: e, life: 2000 });
    });
    await refreshContent();
    setloading(false);
    setDeleteModalFolder(false);
  }

  const updateLevelOperation = async (body: any) => {
    let bodyC = { ...body, parent_id: router.query.id ? router.query.id : mainLevel }
    try {
      setloading(true);
      const req = await updateLevelInfoById(focusLevel?.id, bodyC, session?.accessToken);
      await refreshContent();
      toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });

    } catch (err) {
      toast.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
    } finally {
      setloading(false);
      setUpdateModalLevel(false);
    }
  }

  const deleteLevelOperation = async (id: any) => {
    setloading(true);
    await deleteLevelInfoById(focusLevel?.id, session?.accessToken).catch((e) => {
      setloading(false);
      toast.current.show({ severity: 'error', summary: 'Error', detail: e, life: 2000 });
    });
    await refreshContent();
    setloading(false);
    setDeleteModalLevel(false);
  }

  useEffect(() => {
    if (deleteModalFolder) {
      switch (focusFolder?.documentType) {
        case TIPO_DOCUMENTO_ARCHIVO: {
          setTypeFolder("description")
          break;
        }
        case TIPO_DOCUMENTO_VIDEO: {
          setTypeFolder("tag")
          break;
        }
        default: {
          setTypeFolder("name")
          break;
        }
      }

    }

  }, [focusFolder])


  return (
    <div className="flex flex-row flex-wrap w-full pb-8 overflow-y-auto border-t-4">
      <CustomSpinner state={loading} />

      <ModalEditFile
        currentFile={focusFolder}
        visible={updateModalFolder}
        close={() => setUpdateModalFolder(false)}
        icons={icons}
        editData={updateFolderOperation}
        folderTypes={folderTypes}
      />
      <ModalDelete
        item={focusFolder}
        itemLabel={typeFolder}
        deleteData={deleteFolderOperation}
        visible={deleteModalFolder}
        close={() => setDeleteModalFolder(false)}
      />
      <ModalDelete
        item={focusLevel}
        itemLabel={"name"}
        deleteData={deleteLevelOperation}
        visible={deleteModalLevel}
        close={() => setDeleteModalLevel(false)}
      />
      <LevelUpdateModal
        current={focusLevel}
        updateFunction={updateLevelOperation}
        close={() => setUpdateModalLevel(false)}
        toast={toast}
        visible={updateModalLevel}
      />
      <UpdateInfoFileModal
        close={setUpdateModalFile}
        current={focusFolder}
        updateFunction={updateFileOperation}
        visible={updateModalFile}
        available={availableToClose}
        setAvailable={setAvailableToClose}
        toast={toast} />

      <DisplayFileModal file={focusFolder} visible={viewModalFile} setVisible={setViewModalFile} />
      {
        data?.levels?.map((level, index) => {
          return (
            <LevelOptionBtn
              key={index}
              onEnter={goLevelContent}
              level={level}
              setCurrent={setFocusLevel}
              setViewModalDelete={setDeleteModalLevel}
              setViewModalEdit={setUpdateModalLevel}
            />
          )
        })
      }
      {
        data.files.map((folder, index) => {
          if (folder.documentType == 1) {
            return (
              <FolderOptionBtn
                key={index}
                onEnter={goFolderContent}
                file={folder}
                setCurrent={setFocusFolder}
                setViewModalEdit={setUpdateModalFolder}
                setViewModalDelete={setDeleteModalFolder}
              />
            )
          }
        })
      }
      {
        data.files.map((folder, index) => {
          if (folder.documentType != 1 && folder.documentType <= 3) {
            return (
              <FileOptionBtn
                key={index}
                file={folder}
                setCurrent={setFocusFolder}
                setViewModalEdit={setUpdateModalFile}
                setViewModalDelete={setDeleteModalFolder}
                setViewModalDetail={setViewModalFile}
              />
            )
          } else if (folder.documentType > 3) {
            return <InteractiveOptionBtn item={folder} />
          }
        })
      }
    </div>
  )
}

export default LevelData