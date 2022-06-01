import React from 'react';
import { Dialog } from 'primereact/dialog';
import { DialogLoading } from 'components/elements/dialogs/DialogLoading';
import Image from 'next/image';
import { IconImage } from 'types/icons/Icon';

interface PropsModalDeleteIcon {
  visible: boolean;
  close: () => void
  icon: IconImage;
  deleteIcon: () => void
}
const ModalDeleteIcon = ({ visible, close, icon, deleteIcon }: PropsModalDeleteIcon) => {

  const renderFooter = () => {
    return (
      <div className="flex flex-row justify-end space-x-4">
        <button
          className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
          onClick={() => deleteIcon()}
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
        header="Eliminar Icono"
        draggable={false}
        visible={visible}
        onHide={close}
        style={{ width: '450px' }}
        footer={renderFooter}
        baseZIndex={10}
      >

        <p>
          ¿Esta seguro que desea eliminar el Icono?
        </p>
        <div className='mt-2'>
          <div className='flex items-center justify-center align-center'>
            <div className='p-1 bg-black rounded-lg'>
              <div className="w-16 h-16" >
                <div className="relative w-full h-full ">
                  <Image
                    src={icon.url}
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
export default ModalDeleteIcon;
