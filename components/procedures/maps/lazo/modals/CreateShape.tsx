import React from 'react'
import { ConfirmDialog } from 'primereact/confirmdialog';


interface PropsCreateShape {
  visible: boolean;
  close: () => void;
  addCoordinate: () => void;
}
const CreateShape = ({ visible, close, addCoordinate }: PropsCreateShape) => {



  return (
    <div>
      <ConfirmDialog style={{ width: '450px' }} draggable={false} visible={visible} onHide={close} message="¿Estás seguro de agregar esta forma al Plano?"
        header="Confirmación" accept={addCoordinate} reject={close}
        acceptLabel="Si"
        rejectLabel='No'
      />




    </div>
  )
}

export default CreateShape