import React, { useState } from 'react'
import { LEVEL_ROOT_ID } from 'types/Constantes';
import { ChevronRightIcon } from '@heroicons/react/outline';
import CustomPDFViewer from 'components/utils/CustomPDFViewer';
import { EnumType, EnumTypeDocument, Item } from './BreadCrumb';



interface PropsCustomButton {
  label: string,
  onClick: any,
  disabled?: any
}
export const CustomButton = ({ label, onClick, disabled = false }: PropsCustomButton) => {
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


interface PropsFiles {
  files: any[],
  navigation: (item: Item) => void,
  addDocument: (document: any[]) => void;
  isSelectDocument: (idDocument: any) => boolean;
}

const Files = ({ files, navigation, addDocument, isSelectDocument }: PropsFiles) => {

  const [visible, setVisible] = useState(false);
  const [currentPdf, setCurrentPdf] = useState({
    url: "",
    title: "",
  });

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
      url: file.file_url,
      //url: "http://localhost:8000/api/storage?path=archivos/file_parent_1615/1656703084_storage.pdf",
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


  return <div className=''>
    <CustomPDFViewer visible={visible} close={hidePdf} resource={currentPdf} />
    {files?.map((item: any) => {
      if (item?.documentType == EnumTypeDocument.CONTENEDORA) {
        return (<p
          onClick={() => handleNavigation(item.id, item.name)}
          className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600  dark:text-white">
          <i className='pi pi-folder-open mr-1 text-gray-900 dark:text-white'></i> {item.name}
        </p>)
      }

      if (item?.documentType == EnumTypeDocument.DOCUMENTO) {
        let data = isSelectDocument(item.id);
        return (<div >
          <div className='' style={{ display: "grid", gridTemplateColumns: "1fr min-content" }} >
            <p 
              className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600  dark:text-white truncate">
              <i className='pi pi-file-pdf' onClick={() => openPdf(item)}></i> {item.description}
            </p>
            <p className='ml-2'>
              <CustomButton onClick={() => { addDocument(item) }} label="Agregar" disabled={data} />
            </p>
          </div>

        </div>)
      }


      return <></>
    })}
  </div>
}

export default Files;



