import { getFilesById, updateFileStoreData, updateTypeFolder } from 'api/FetchData/rest/FilesFetch'

import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner'
import { useGetCustomSession } from 'hooks/useCustomSession'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import { FILE_CONTENT } from 'types/Constantes'
import { TIPO_DOCUMENTO_ARCHIVO, TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS, TIPO_DOCUMENTO_VIDEO } from 'types/FolderTypes'
import { FileRecursiveStructure, FilesStructure, IconStructure } from 'types/UsefullTypes'
import FileOptionBtn from '../buttons/FileOptionBtn'
import FolderOptionBtn from '../buttons/FolderOptionBtn'
import ModalDelete from 'components/elements/modals/ModalDelete';
import { deleteFileById } from 'api/FetchData/files/FileService'
import PDFViewer from 'components/PDFViewer'
import UpdateInfoFileModal from '../modal/UpdateInfoFileModal'
import DisplayFileModal from '../modal/DisplayFileModal'
import ModalEditFile from 'components/admin/interactivos/modals/ModalEditFile'

interface PropsFolderData {
  data: FileRecursiveStructure,
  toast: any,
  icons: IconStructure[],
  setData: React.Dispatch<any>
}

const folderTypes = [
  { name: "Carpeta Contendedora de Documentos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA },
  { name: "Carpeta Contendedora de Videos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA_VIDEOS }
]

const FolderData = ({ data, setData, toast, icons }: PropsFolderData) => {
  const router = useRouter();
  const session = useGetCustomSession();
  const [focusFolder, setFocusFolder] = useState<FilesStructure>();
  const [availableToClose, setAvailableToClose] = useState(true);
  const [updateModalFolder, setUpdateModalFolder] = useState(false);
  const [deleteModalFolder, setDeleteModalFolder] = useState(false);
  const [viewModalFile, setViewModalFile] = useState(false);
  const [updateModalFile, setUpdateModalFile] = useState(false);
  const [typeFolder, setTypeFolder] = useState("")

  const [loading, setloading] = useState(false);

  const goFolderContent = (id: any) => {
    router.push({
      pathname: "/admin/files/FileManager",
      query: { type: FILE_CONTENT, id: id }
    })
  }

  const refreshFolderContent = async () => {
    let request = await getFilesById(router.query.id, session?.accessToken);
    let payload = await request.data;
    setData(payload.data[0]);
  }

  const updateFolderOperation = async (id: any, body: any) => {
    try {
      setloading(true);
      const request = await updateTypeFolder(id, body, session?.accessToken);
      await refreshFolderContent();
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
      await refreshFolderContent();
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
    await refreshFolderContent();
    setloading(false);
    setDeleteModalFolder(false);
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
    <>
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
      <UpdateInfoFileModal
        close={setUpdateModalFile}
        current={focusFolder}
        updateFunction={updateFileOperation}
        visible={updateModalFile}
        available={availableToClose}
        setAvailable={setAvailableToClose}
        toast={toast}
        setFileView={setViewModalFile}
        setFocusFolder={setFocusFolder} />

      <DisplayFileModal file={focusFolder} visible={viewModalFile} setVisible={setViewModalFile} />
      <div className="flex flex-wrap w-full pb-8 overflow-y-auto border-t-4">
        {
          data.files.map((folder, index) => {
            if (folder.documentType == TIPO_DOCUMENTO_CARPETA_CONTENEDORA) {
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
            if (folder.documentType > TIPO_DOCUMENTO_CARPETA_CONTENEDORA) {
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
            }
          })
        }
      </div>
    </>
  )
}

export default FolderData