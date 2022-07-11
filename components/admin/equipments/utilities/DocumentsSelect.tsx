import React, { useState } from 'react'
import CustomPDFViewer from 'components/utils/CustomPDFViewer';

export interface FileDocument {
  id: any;
  description: any;
  name: any;
}
const empty = {
  url: "",
  title: "",
}

interface PropsDocuments {
  title: string;
  documents: FileDocument[];
  remove: (id: any) => void
}


const DocumentsSelect = ({ documents, remove, title }: PropsDocuments) => {
  const [visible, setVisible] = useState(false);
  const [currentPdf, setCurrentPdf] = useState(empty);

  const hidePdf = () => {
    setVisible(false);
  }

  const openPdf = (file: any) => {
    let data = {
      url: file.file_url,
      title: file.description,
    }
    setCurrentPdf(data);
    setVisible(true)
  }

  return (<div>

    <div className='text-lg text-black dark:text-white font-semibold'>{title}</div>
    <div className='border border-gray-400 rounded  p-4 '>
      <CustomPDFViewer visible={visible} close={hidePdf} resource={currentPdf} />
      {documents?.length > 0 && <div className='text-sm font-semibold mb-1 dark:text-white ' >Documentos Asociados: {documents?.length}</div>}

      {documents?.length > 0 &&
        <div className='text-sm font-bold uppercase text-left dark:text-white  text-left' style={{ display: "grid", gap: "5px", gridTemplateColumns: "1fr 10rem 10rem 4rem" }} >
          <p> Nombre
          </p>

          <p>
            Código Primario
          </p>
          <p>
            Código Secundario
          </p>
          <p>

          </p>


        </div>

      }

      {documents?.map((item: any, index) => {

        return (<div  >
          <div className='text-sm' style={{ display: "grid", gap: "5px", gridTemplateColumns: "1fr 10rem 10rem 4rem", }} >
            <p
              className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600  dark:text-white ">
              <i className='pi pi-file-pdf' onClick={() => openPdf(item)}></i> {item.description}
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
              <span className='text-red-500 hover:bg-red-100 cursor-pointer' onClick={() => { remove(item.id) }}>Eliminar</span>
            </p>
          </div>

        </div>)


      })}
    </div>
  </div>
  )

}

export default DocumentsSelect;