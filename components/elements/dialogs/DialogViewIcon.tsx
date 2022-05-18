import React from 'react';
import Image from 'next/image';
import { Level } from 'types/fileManager'
import { Icon } from 'types/fileManager'
import { Dialog } from 'primereact/dialog';

interface PropsFile {
  icon: Icon | null
  estado: any
  cambioEstado: any
  history: any
  updateHistory: any
  actualizar: any
}


const DialogViewImage = (propsFile: PropsFile) => {
  return (
    <>
      <Dialog
        header={propsFile.icon?.name}
        draggable={false}
        visible={propsFile.estado}
        onHide={() => propsFile.cambioEstado(false)}
        className='w-11/12 md:w-7/12' 
      >
        <div className='space-y-3'>
          <div className='flex items-center justify-center align-center bg-black' style={{ minHeight: "24rem" }}>
            <div className="flex items-center justify-center align-center p-5">
              <img src={propsFile.icon?.url!} style={{ maxHeight: "65vh" }} />
            </div>
          </div>
        </div>

      </Dialog>
    </>
  );
}
export default DialogViewImage;
