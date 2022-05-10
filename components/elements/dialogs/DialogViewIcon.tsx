  import React from 'react';
import Image from 'next/image';
import {Level} from 'types/fileManager'
import {Icon} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';

interface PropsFile{
  icon: Icon|null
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
        header={propsFile.icon?.name}
        draggable={false} 
        visible={propsFile.estado} 
        onHide={() => propsFile.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{
          width: '70vw',
          height: '50vw'
        }} 
      >
        <div className="relative w-full h-full bg-black">
          <div className="absolute w-full h-full">
          <Image
            alt="Mountains"
            src={propsFile.icon?.url!}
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
