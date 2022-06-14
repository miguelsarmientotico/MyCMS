import React from 'react';
import { Dialog } from 'primereact/dialog';
import Image from 'next/image';
import { ImagesEstructure } from 'types/UsefullTypes';

interface PropsModalDeleteImageLevel {
  visible: boolean;
  close: () => void
  image: ImagesEstructure;
  deleteImageLevel: () => void
}
const ModalDeleteImageLevel = ({ image, visible, close, deleteImageLevel }: PropsModalDeleteImageLevel) => {
  const renderFooter = () => {
    return (
      <div className="flex flex-row justify-end space-x-4">
        <button
          className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
          onClick={() => deleteImageLevel()}
        >
          Eliminar
        </button>
        <button className="px-4 py-1 text-white bg-red-500 rounded-2xl" onClick={close}>
          Cerrar
        </button>
      </div>
    );
  }

  return (
    <>
      <Dialog
        header="Eliminar Imagen"
        draggable={false}
        visible={visible}
        onHide={close}
        style={{ width: '450px' }}
        footer={renderFooter}
        baseZIndex={10}
      >

        <p>
          ¿Esta seguro que desea eliminar esta Imagen?
        </p>
        <div className='mt-2'>
          <div className='flex items-center justify-center align-center'>
            <div className='p-1 rounded-lg'>
              <div className="w-48 h-48 md:w-64 md:h-64" >
                <div className="relative w-full h-full ">
                  <Image
                    src={image.url}
                    alt="Folder logo" layout="fill"
                    objectFit="contain"
                    draggable={false}
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

      </Dialog>
    </>
  );
}
export default ModalDeleteImageLevel;
