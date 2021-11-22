import React from 'react';
import Image from 'next/image';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';

interface PropsFile{
  levelParams: Level
  fileParams: File
  estado: any
  cambioEstado: any
  history: any
  updateHistory: any
  actualizar: any
}

const DialogViewImage = (propsFile:PropsFile) =>{
  return(
    <>
      <Dialog 
        header={propsFile.fileParams.name} 
        visible={propsFile.estado} 
        onHide={() => propsFile.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{
          width: '70vw',
          height: '50vw'
        }} 
      >
        <div className="relative w-full h-full">
          <div className="absolute w-full h-full">
          <Image
            alt="Mountains"
            src={propsFile.fileParams.file_url!}
            layout="fill"
            objectFit="contain" 
          />
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogViewImage;
