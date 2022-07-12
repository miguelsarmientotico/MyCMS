import React, { ChangeEvent, DragEvent, useState } from 'react'
import { getNameAndExtension } from './Functions';
interface PropsDrop {
  files: File[] | null;
  setFiles: any;
  errors: string[];
  setErrors: any;
  format: string;
  size: number;
  multiple?: boolean
}

interface ValidateFile {
  status: boolean,
  error: string,
  file: File | null
}

const DropZoneMultiple = ({ files, setFiles, errors, setErrors, format, size, multiple }: PropsDrop) => {
  const [dropZoneActive, setDropZoneActive] = useState(false);

  const validateFile = (file: File | null): ValidateFile => {
    let err = "";
    let error = false;
    if (file) {
      err = file.name;
      if (file?.size && file?.size > size) {
        error = true;
        err = err + ` El archivo debe tener un tamaño menor a ${size / 1024000}MB`;
      }
      let fileName = getNameAndExtension(file.name);
      console.log(fileName)
      if (!format.toLowerCase().includes(fileName.extension)) {
        error = true;
        err = err + "\n No es un tipo de archivo valido"
      }
    } else {
      err = "Error al cargar archivo"
    }
    if (error) {
      return { status: false, error: err, file: null }
    }
    else {
      return { status: true, error: err, file: file }
    }
  }


  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    let array: any[] = [];
    let errores: any[] = [];
    let fulled = multiple ? e.dataTransfer.files.length : 1;
    for (var i = 0; i < fulled; i++) {
      let item = e.dataTransfer.files.item(i)
      let estado = validateFile(item);
      if (estado.status)
        array.push(item)
      else
        errores.push(estado.error);
    }
    if (multiple) {
      setFiles(files?.concat(array));
      setErrors(errors.concat(errores));
    } else {
      setFiles(array);
      setErrors(errores);
    }
  }
  const handleFilesBrowser = (filesList: FileList) => {
    let array: any[] = [];
    let errores: any[] = [];
    for (var i = 0; i < filesList.length; i++) {
      let item = filesList.item(i)
      let estado = validateFile(item);
      if (estado.status)
        array.push(estado.file);
      else
        errores.push(estado.error);
    }
    if (multiple) {
      setFiles(files?.concat(array));
      setErrors(errors.concat(errores));
    } else {
      setFiles(array);
      setErrors(errores);
    }
  }

  return (

    <div
      onDragOver={(e: any) => { setDropZoneActive(true); e.preventDefault(); }}
      onDragLeave={(e: any) => { setDropZoneActive(false); e.preventDefault(); }}
      onDrop={(event: DragEvent<HTMLDivElement>) => { handleDrop(event) }}
      className={`border-dashed border-2 border-gray-400 mt-3 w-full h-full m-auto py-2 px-8 rounded-lg flex flex-col items-center 
          ${dropZoneActive ? 'border-gray-600' : ''}`}
    >
      <div className='modalInput'>
        <div>
          <i className='pi pi-video text-gray-400' style={{ 'fontSize': '2em' }} />
          <span className='text-lg text-gray-400'>Arrastra y suelta aquí</span>
        </div>
        <label htmlFor="file-upload" className="custom-file-upload">
          <i className="pi pi-cloud-upload"></i> Subir Archivos
        </label>
        <input id="file-upload" type="file" multiple={multiple ? true : false} accept={format}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            if (e.target.files)
              handleFilesBrowser(e.target.files)
          }}
        />
      </div>
      {
        /*  files ?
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
           </> */
      }
      {
        /* error != null ?
          error != '' ? <div className='border-l-4 mt-2 border-red-700 bg-red-400 text-white w-full'>{error}</div> :
            null
          : null */
      }
    </div>

  )
}

export default DropZoneMultiple
