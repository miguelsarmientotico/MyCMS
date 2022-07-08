import React, { useState } from 'react'
import { LEVEL_ROOT_ID } from 'types/Constantes';
import { ChevronRightIcon } from '@heroicons/react/outline';
import CustomPDFViewer from 'components/utils/CustomPDFViewer';
import { EnumType, EnumTypeDocument, Item } from './BreadCrumb';
import { CustomButton } from './Files';




interface PropsFiles {
  files: any[],
  addDocument: (document: any[]) => void;
  isSelectDocument: (idDocument: any) => boolean;
}

const FilesSearch = ({ files, addDocument, isSelectDocument }: PropsFiles) => {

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
      // url: file.file_url,
      url: "http://localhost:8000/api/storage?path=archivos/file_parent_1615/1656703084_storage.pdf",
      title: file.description,
    }
    setCurrentPdf(data);
    setVisible(true)
  }




  return <>
    <CustomPDFViewer visible={visible} close={hidePdf} resource={currentPdf} />
    {files?.length > 0 &&
      <div className='text-sm font-bold uppercase text-left dark:text-white ' style={{ display: "grid", gap: "5px", gridTemplateColumns: "1fr 10rem 10rem 10rem 4rem" }} >
        <p> description
        </p>
        <p>
          name
        </p>
        <p>
          code_primary
        </p>
        <p>
          code_secondary
        </p>
        <p>

        </p>



      </div>
    }
    {files?.map((item: any, index) => {

      if (item?.documentType == EnumTypeDocument.DOCUMENTO) {
        let data = isSelectDocument(item.id);
        return (<div className='' >
          <div className='text-sm' style={{ display: "grid", gap: "5px", gridTemplateColumns: "1fr 10rem 10rem 10rem 4rem" }} >
            <p
              className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600  dark:text-white ">
              <i className='pi pi-file-pdf' onClick={() => openPdf(item)}></i>{item.description}
            </p>
            <p
              className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600  dark:text-white break-words" >
              {item.name}
            </p>
            <p
              className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600  dark:text-white break-words " >
              {item.code_primary}
            </p>
            <p
              className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600  dark:text-white break-words " >
              {item.code_secondary}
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

export default FilesSearch;



