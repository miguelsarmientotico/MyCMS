import React, { useRef, useState } from 'react';
import { FileUpload, FileUploadHandlerParam } from 'primereact/fileupload';
import { Dialog } from 'primereact/dialog';

interface PropsCreateImageLevel{
  visible: boolean;
  close: ()=>void,
  saveData: (filesIcon: File[]) => void;
}


const ModalCreateImageLevel = ({visible, close, saveData}:PropsCreateImageLevel) => {

  const handleUpload = (e: FileUploadHandlerParam) => {
    saveData(e.files);
  }
  return (

    <>
      
      <Dialog 
        header="Agregar Imagen"
        draggable={false} 
        visible={visible} 
        onHide={close} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '50vw'}} 
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8" >
        
          <div className="card">
            <FileUpload 
              name="files[]" 
              url="https://primefaces.org/primereact/showcase/upload.php" 
              mode="advanced"
              multiple 
              //onUpload={onUpload} 
              chooseLabel="Anádir"
              uploadLabel="Subir"
              cancelLabel="Cancelar"
              previewWidth={100}
              customUpload={true}
              emptyTemplate={
                <p className="p-m-0">Arrastre y suelte archivos aquí para subir.</p>
              }

              itemTemplate={null}
              headerTemplate={null}
              uploadHandler={handleUpload}
            />
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default ModalCreateImageLevel;
