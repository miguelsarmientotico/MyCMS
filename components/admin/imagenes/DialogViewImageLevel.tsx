import React from 'react';
import Image from 'next/image';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {ImageLevel} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';

interface PropsFile{
  levelParams: Level
  fileParams: File
  imageParams: ImageLevel
  estado: any
  cambioEstado: any
  history: any
  updateHistory: any
  actualizar: any
}

const DialogViewImageLevel = (propsFile:PropsFile) =>{
  return(
    <>
      <Dialog
        draggable={false} 
        header={propsFile.imageParams.name} 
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
            src={propsFile.imageParams.url}
            layout="fill"
            objectFit="contain" 
          />
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default DialogViewImageLevel;
