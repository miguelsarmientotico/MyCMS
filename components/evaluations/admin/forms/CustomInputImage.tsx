import React, { ChangeEvent, DragEvent, useState } from 'react'
export  const IMAGE_JPG_PNG_JPEG = ".jpg, .png, .jpeg, |image/*";
export const IMAGE_GIFT = ".gif, |image*";
export const IMAGE_SVG = ".svg, svg+xml, |image*";

export const SIZE_MAX_IMAGE = 12288000; // 12 MB
const DropZone = ({ file, setFile, format, onChange, error }: any) => {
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
            :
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
            </>
        }
      </div>
    </div>
  )
}

export interface PropsCustomInputImage {
  label: string;
  imageFile: any;
  setImageFile: any;
  error: string;
  setError: any
  formatAccept?: string;
  className?: string;
}

const CustomInputImage = ({ label, imageFile, setImageFile, error, setError, formatAccept = IMAGE_JPG_PNG_JPEG, className=""}: PropsCustomInputImage) => {
  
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
    <DropZone file={imageFile} setFile={setImageFile} format={formatAccept} onChange={onChange} error={error} />
  </div>
}

export default CustomInputImage
