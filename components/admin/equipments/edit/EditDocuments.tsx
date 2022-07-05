import React, { useState, DragEvent, useRef, useEffect } from 'react'

import { useFormik } from 'formik';
import DropZone from './DropZone';
import { updateEquipoInteractivo } from 'api/FetchData/rest/InteractivosFetch';
import { Toast } from 'primereact/toast';
import router from 'next/router';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import * as Yup from 'yup'
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import CustomInputImageEdit from 'components/evaluations/admin/forms/CustomInputImageEdit';
import { IMAGE_GIFT } from 'components/evaluations/admin/forms/CustomInputImage';
import { Button } from 'primereact/button';
import { HTML_EDITOR_EQUIPMENT } from 'types/ConstantesShape';
import { LEVEL_ROOT_ID } from 'types/Constantes';
import useCustomSession from 'hooks/useCustomSession';
import { getLevel } from 'api/FetchData/levelfile/LevelFilesService';
import { getFilesById } from 'api/FetchData/rest/FilesFetch';
import { ChevronRightIcon } from '@heroicons/react/outline';
import CustomPDFViewer from 'components/utils/CustomPDFViewer';
import { CustomButtonShow } from 'components/elements/buttons/CustomButtonActionsBody';
import { Card } from 'primereact/card';
interface PropsEditDocuments {
  equipment: any;
}



const enum EnumTypeDocument {
  CONTENEDORA = 1,
  DOCUMENTO = 2,
}
const enum EnumType {
  LEVEL = 1,
  FILE = 2,
  DOCUMENT = 3,
}


const stateInicial = {
  label: "Inicio",
  id: LEVEL_ROOT_ID,
  type: EnumType.LEVEL
}


interface Item {
  label: string;
  id: any;
  type: EnumType
}

interface PropsBread {
  items: Item[],
  navigation: (index: number) => void
}
const BreadCrumb = ({ items, navigation }: PropsBread) => {

  return <div className="flex flex-row items-center space-x-1">
    {
      items.map((enlace, index) => {
        return (
          <div key={index} className="flex flex-row items-center space-x-1 mt-2 ml-2">
            {
              index !== 0 ?
                <span
                  className="text-xs dark:text-white"
                >
                  <ChevronRightIcon className="w-4 h-4" />
                </span>
                :
                null
            }
            <span
              className="text-xs cursor-pointer dark:text-white"
              onClick={() => navigation(index)}
            >
              {enlace.label}
            </span>
          </div>
        );
      })
    }
  </div>
}

const Levels = ({ levels, navigation }: any) => {

  const handleNavigation = (id: any, name: any) => {
    navigation({
      id: id,
      type: EnumType.LEVEL,
      label: name,
    });
  }
  return <>
  
    {levels?.map((item: any) => {
      return <p
        onClick={() => handleNavigation(item.id, item.name)}
        className="cursor-pointer hover:bg-gray-200 dark:text-white">
        <i className='pi pi-folder mr-1 text-gray-900 dark:text-white'></i>{item.name}
      </p>
    })}
  </>
}
const empty = {
  url: "",
  title: "",
}
const DocumentFile = ({ file }: any) => {


}

interface PropsCustomButton {
  label: string,
  onClick: any,
  disabled?: any
}
const CustomButton = ({ label, onClick, disabled = false }: PropsCustomButton) => {
  if (disabled) {
    return (
      <span className="custom-button">
        <button className="text-red-500 cursor-not-allowed" disabled>
          {label}
        </button>

      </span>)
  }
  return <span className="custom-button">
    <button className="text-indigo-600 hover:text-indigo-900" onClick={onClick}>
      {label}
    </button>

  </span>
}

const Files = ({ files, navigation, addDocument, isSelectDocument }: any) => {

  const [visible, setVisible] = useState(false);
  const [currentPdf, setCurrentPdf] = useState(empty);

  const hidePdf = () => {
    setVisible(false);
  }
  interface PropsCustomButton {
    onClick: any;
    label: string;
    disabled?: boolean;
  }

  const openPdf = (file: any) => {
    let data = {
      // url: file.file_url,
      url: "http://localhost:8000/api/storage?path=archivos/file_parent_1615/1656703084_storage.pdf",
      title: file.description,
    }
    setCurrentPdf(data);
    setVisible(true)
  }

  const handleNavigation = (id: any, name: any) => {
    navigation({
      id: id,
      type: EnumType.FILE,
      label: name,
    });
  }


  return <>
    <CustomPDFViewer visible={visible} close={hidePdf} resource={currentPdf} />
    {files?.map((item: any) => {
      if (item?.documentType == EnumTypeDocument.CONTENEDORA) {
        return (<p
          onClick={() => handleNavigation(item.id, item.name)}
          className="cursor-pointer hover:bg-green-200 dark:text-white">
           <i className='pi pi-folder-open mr-1 text-gray-900 dark:text-white'></i> {item.name}
        </p>)
      }

      if (item?.documentType == EnumTypeDocument.DOCUMENTO) {
        let data = isSelectDocument(item.id);
        return (<div >
          <div className='' style={{ display: "grid", gridTemplateColumns: "1fr min-content" }} >
            <p onClick={() => openPdf(item)}
              className="cursor-pointer hover:bg-green-500 dark:text-white truncate">
              <i className='pi pi-file-pdf'></i> {item.description} ({item.name})
            </p>
            <p className='ml-2'>
              <CustomButton onClick={() => { addDocument(item) }} label="Agregar" disabled={data} />
            </p>
          </div>

        </div>)
      }


      return <></>
    })}
  </>
}

interface PropsDocuments {
  documents: FileDocument[];
  remove: (id: any) => void
}

interface FileDocument {
  id: any;
  description: any;
  name: any;
}

const DocumentsSelect = ({ documents, remove }: PropsDocuments) => {
  const [visible, setVisible] = useState(false);
  const [currentPdf, setCurrentPdf] = useState(empty);

  const hidePdf = () => {
    setVisible(false);
  }

  const openPdf = (file: any) => {
    let data = {
      // url: file.file_url,
      url: "http://localhost:8000/api/storage?path=archivos/file_parent_1615/1656703084_storage.pdf",
      title: file.description,
    }
    setCurrentPdf(data);
    setVisible(true)
  }

  return (<div className='border border-gray-400 rounded  p-4 '>
    {documents.map((item) => {
      return (
        <div className=''>
          <CustomPDFViewer visible={visible} close={hidePdf} resource={currentPdf} />
          <div >
            <div className='' style={{ display: "grid", gridTemplateColumns: "1fr min-content" }} >
              <p onClick={() => openPdf(item)}
                className="cursor-pointer hover:bg-gray-200 dark:text-white truncate">
                <i className='pi pi-file-pdf'></i> {item.description} ({item.name})
              </p>
              <p className='ml-2'>

                <span className='text-red-500 hover:bg-red-100 cursor-pointer' onClick={() => { remove(item.id) }}>Eliminar</span>

              </p>
            </div>

          </div>

        </div>
      )
    })}
  </div>)

}

const inicio = {
  name: "55-RVA",
  description: "Documento",
  id: 5,
}
const EditDocuments = ({ equipment }: PropsEditDocuments) => {


  const [currentFile, setCurrentFile] = useState(stateInicial);
  const [data, setData] = useState<any>({});
  const { session } = useCustomSession("*login");
  const [bread, setBread] = useState([stateInicial])
  const [loading, setLoading] = useState(false);
  const [currentDocuments, setCurrentDocuments] = useState<FileDocument[]>([inicio, inicio]);

  const initLoading = () => {
    setLoading(true);
  }
  const finishLoading = () => {
    setLoading(false);
  }
  const getLevelDocuments = async (id: any) => {
    initLoading()
    const resp = await getLevel(id, session?.accessToken).finally(finishLoading);
    const payload = resp.data;
    setData(payload.data[0]);
  }

  const getFileDocuments = async (id: any) => {
    initLoading()
    const resp = await getFilesById(id, session?.accessToken).finally(finishLoading);
    const payload = resp.data;
    setData(payload.data[0]);
  }

  const getData = () => {
    const { type, id } = currentFile

    switch (type) {
      case EnumType.LEVEL:
        getLevelDocuments(id);
        break;
      case EnumType.FILE:
        getFileDocuments(id);
        break
      default:

    }
  }

  useEffect(() => {
    getData();
  }, [currentFile]);

  const navigation = (data: { id: any, type: EnumType, label: string }) => {
    setCurrentFile(data);
    let newBread = bread.concat(data);
    setBread(newBread);
  }

  const navigationBread = (index: number) => {
    if (index < bread.length) {
      const newBread = bread.slice(0, index + 1);
      setBread(newBread);
      setCurrentFile(bread[index]);
    }
  }

  const removeDocument = (id: any) => {
    const data = currentDocuments.filter((item) => item.id != id);
    setCurrentDocuments(data);
  }

  const addDocument = (document: any) => {

    if (!isPresentDocument(document.id)) {
      let documents = currentDocuments.concat(document);
      setCurrentDocuments(documents);
    }

  }
  const isPresentDocument = (id: any) => {
    let index = currentDocuments.findIndex(item => item.id == id);
    return index == -1 ? false : true;
  }

  return (


    <div className='mt-0 '>

      <div>
        {console.log("Data", data)}
        <div className='text-lg text-black dark:text-white font-semibold'>Documentos Asociados</div>
        <DocumentsSelect documents={currentDocuments} remove={removeDocument} />
      </div>

      <div>
        <div className='text-lg text-black dark:text-white font-semibold'>Seleccionar</div>

        <div className='border border-gray-400 rounded  p-4 '>
          <div className='mb-2'>
            <BreadCrumb items={bread} navigation={navigationBread} />
          </div>
          {
            loading ? <div>Cargando ...</div> :
              <div className=''>
                  
                <Levels levels={data?.levels} navigation={navigation} />
                <Files files={data?.files} navigation={navigation} addDocument={addDocument} isSelectDocument={isPresentDocument} />
              </div>
          }
        </div>
      </div>
    </div>
  )
}

export default EditDocuments
