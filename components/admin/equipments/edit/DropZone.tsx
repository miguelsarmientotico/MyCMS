import React, { ChangeEvent, DragEvent, useState } from 'react'

const DropZone = ({ files, setFiles, format, size }: any) => {
  const [dropZoneActive, setDropZoneActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File | null) => {
    if (file) {
      let err = '';
      console.log(file.size, file.type)
      if (file?.size && file?.size > size) {
        err = `El archivo debe tener un tamaño menor a ${size / 1024000}MB`;
      }
      const ext = file?.type.split("/")
      console.log(file.type)
      if (!format.toLowerCase().includes(ext[0]) || !format.toLowerCase().includes(ext[1])) {
        err = err + "\n No es un tipo de archivo valido"
      }
      if (err == '') {
        setError('')
        setFiles(file)
      }
      else
        setError(err);
    }
  }


  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    /*let array: any[] = [];
    for (var i = 0; i < e.dataTransfer.files.length; i++) {
      array.push(e.dataTransfer.files.item(i));
    }*/
    let file0 = e.dataTransfer.files.item(0);
    validateFile(file0);
  }

  const handleFilesBrowser = (files: FileList) => {
    validateFile(files[0]);
  }

  return (
    <div>
      <div
        onDragOver={(e: any) => { setDropZoneActive(true); e.preventDefault(); }}
        onDragLeave={(e: any) => { setDropZoneActive(false); e.preventDefault(); }}
        onDrop={(event: DragEvent<HTMLDivElement>) => { handleDrop(event) }}
        className={`border-dashed border-2 border-gray-400 mt-3 max-w-2xl m-auto py-2 px-8 rounded-lg flex flex-col items-center 
          ${dropZoneActive ? 'border-gray-600' : ''}`}
      >
        {
          files ?
            <div>
              <div className='text-gray-400 flex flex-row space-x-4 text-gra'>
                <i className='pi pi-file' style={{ 'fontSize': '2em' }} />
                {files.name}
                <div>
                  <button><i className='pi pi-times-circle text-red-500' onClick={() => { setFiles(null) }} /></button>
                </div>
              </div>
            </div>
            :
            <>
              <i className='pi pi-video text-gray-400' style={{ 'fontSize': '2em' }} />
              <span className='text-lg text-gray-400'>Arrastra y suelta aquí</span>
              <input type='file' className='text-white bg-blue-600 p-1 rounded-md'
                value={files}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  if (e.target.files)
                    handleFilesBrowser(e.target.files)
                }}
                accept={format} />
            </>
        }
        {
          error != null ?
            error != '' ? <div className='border-l-4 mt-2 border-red-700 bg-red-400 text-white w-full'>{error}</div> :
              null
            : null
        }
      </div>
    </div>
  )
}

export default DropZone
