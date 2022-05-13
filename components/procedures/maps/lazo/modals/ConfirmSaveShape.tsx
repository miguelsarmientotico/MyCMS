import { Dialog } from 'primereact/dialog'
import React, { useState } from 'react'
import { ShapeLazo } from 'types/map/MapShape';

interface PropsConfirmShape {
  visible: boolean;
  close: () => void;
  shape: ShapeLazo;
  save: () => void;
}
const ConfirmSaveShape = ({ visible, close, shape, save }: PropsConfirmShape) => {

  const Footer = (
    <div>
      <div className='space-y-3 mb-16'>
        <div className='flex space-y-5'>
        </div>
        <div className='flex m-3 px-3 absolute bottom-0 right-0'>
          <div className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2 cursor-pointer'
            onClick={async () => {
              save();
            }} >
            Guardar
          </div>
          <div className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2 cursor-pointer'
            onClick={close}>Cancelar</div>
        </div>
      </div>
    </div>
  )



  return (
    <div>

      <Dialog header="Guardar" draggable={false} footer={Footer} onHide={close} visible={visible} style={{ width: '500px' }} >
        <div>
          <div>
            <div>
              <p className='font-bold '>Se actualizara la información y las formas del Plano:</p>
            </div>
            {

              <p>Forma Interactiva: <span className='font-semibold'>{shape?.tag}</span>
              </p>

            }

          </div>

        </div>

      </Dialog>
    </div>
  )
}

export default ConfirmSaveShape