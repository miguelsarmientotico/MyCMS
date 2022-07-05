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
  title:string;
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
      // url: file.file_url,
      url: "http://localhost:8000/api/storage?path=archivos/file_parent_1615/1656703084_storage.pdf",
      title: file.description,
    }
    setCurrentPdf(data);
    setVisible(true)
  }

  return (<div>

    <div className='text-lg text-black dark:text-white font-semibold'>{title}</div>
    <div className='border border-gray-400 rounded  p-4  overflow-y-auto  max-h-80'>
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
    </div>
  </div>
  )

}

export default DocumentsSelect;