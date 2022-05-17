import React, { ChangeEvent, DragEvent, useState } from 'react'
import { IMAGE_JPG_PNG_JPEG, PropsCustomInputImage, SIZE_MAX_IMAGE } from './CustomInputImage';

const DropZoneEdit = ({ file, setFile, format, onChange, imageUrl, setImageUrl, error}: any) => {
  const [dropZoneActive, setDropZoneActive] = useState(false);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    let file0 = e.dataTransfer.files.item(0);
    console.log(file0);
    onChange(file0);
  }

  const handleFilesBrowser = (files: FileList) => {
    onChange(files[0]);
  }
  return (
    <div>
      <div
        onDragOver={(e: any) => { setDropZoneActive(true); e.preventDefault(); }}
        onDragLeave={(e: any) => { setDropZoneActive(false); e.preventDefault(); }}
        onDrop={(event: DragEvent<HTMLDivElement>) => { handleDrop(event) }}
        className={`border-dashed border-2 border-gray-400 mt-2 max-w-2xl m-auto py-2 px-8 rounded-lg flex flex-col items-center 
          ${dropZoneActive ? 'border-gray-600' : ''}`}
      >

        {
          file ?
            <div>
              <div className='text-gray-400 flex flex-row space-x-4 text-gray items-center'>
                <div>
                  <img src={URL.createObjectURL(file)} className="w-full mr-2"></img>
                  <div className='text-sm text-center text-gray-800'>{file.name}</div>
                </div>
                <div>
                  <button><i className='pi pi-times-circle text-red-500' style={{ 'fontSize': '2em' }} onClick={() => { setFile(null) }} /></button>
                </div>
              </div>
            </div>
            : (
              imageUrl ?
                <div>
                  <div className='text-gray-400 flex flex-row space-x-4 text-gray items-center'>
                    <div>
                      <img src={imageUrl.src} alt="Imagen" className="w-full mr-2"></img>
                      <div className='text-sm text-center text-gray-800'>{imageUrl.name}</div>
                    </div>

                    <div>
                      <button><i className='pi pi-times-circle text-red-500' style={{ 'fontSize': '2em' }} onClick={() => { setFile(null); setImageUrl(null); }} /></button>
                    </div>
                  </div>
                </div> :
                <>
                  <i className='pi pi-video text-gray-400' style={{ 'fontSize': '2em' }} />
                  <span className='text-lg text-gray-400'>Arrastra y suelta aquí</span>
                  <input type='file' className='text-white bg-blue-600 p-1 rounded-md'
                    value={file}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      if (e.target.files)
                        handleFilesBrowser(e.target.files)
                    }}
                    accept={format} />
                     {error && <div><small className="p-error p-d-block">{error}</small></div>}
                </>)
        }
      </div>
    </div>
  )
}

interface PropsCustomInputImageEdit extends PropsCustomInputImage {
  imageUrl: null | {
    src: string,
    name: string
  }
  setImageUrl: any;
}

const CustomInputImageEdit = ({ label, imageFile, setImageFile, error, setError, imageUrl, setImageUrl, formatAccept=IMAGE_JPG_PNG_JPEG, className="" }: PropsCustomInputImageEdit) => {

  const sizeMaxFile = SIZE_MAX_IMAGE;

  const onChange = (file: File | null) => {
    if (file) {
      let err = '';
      console.log(file.size, file.type)
      if (file?.size && file?.size > sizeMaxFile) {
        err = `El archivo debe tener un tamaño menor a ${sizeMaxFile / 1024000}MB. `;
      }
      const ext = file?.type.split("/")
      console.log(file.type)
      if (!formatAccept.toLowerCase().includes(ext[0]) || !formatAccept.toLowerCase().includes(ext[1])) {
        err = err + "No es un tipo de archivo valido. "
      }
      if (err == '') {
        setError('')
        setImageFile(file)
      }
      else
        setError(err);
    }
  }

  return <div className="p-field">
    <label className={`my-1 block ${className}`}>{label}</label>
    <DropZoneEdit file={imageFile} setFile={setImageFile} format={formatAccept} onChange={onChange} imageUrl={imageUrl} setImageUrl={setImageUrl} error={error} />
   
  </div>
}

export default CustomInputImageEdit
