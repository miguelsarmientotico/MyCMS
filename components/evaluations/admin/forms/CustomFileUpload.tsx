import { FileUpload, FileUploadHandlerParam } from "primereact/fileupload";
import { InputText } from "primereact/inputtext";


interface PropsCustomFileUpload {
  uploadHandler: (file: File[]) => void
  accept?: string | undefined;
}

const CustomFileUpload = ({ uploadHandler, accept = undefined }: PropsCustomFileUpload) => {

  const handleUpload = (e: FileUploadHandlerParam) => {
    uploadHandler(e.files);
  }

  return (
    <div className="card">
      <FileUpload
        name="files[]"
        mode="advanced"
        multiple
        chooseLabel="Anádir"
        uploadLabel="Subir"
        cancelLabel="Cancelar"
        previewWidth={100}
        customUpload={true}
        emptyTemplate={
          <p className="p-m-0">Arrastre y suelte archivos aquí para subir.</p>
        }
        accept={accept}
        itemTemplate={null}
        headerTemplate={null}
        uploadHandler={handleUpload}
      />
    </div>
  )
}

export default CustomFileUpload
