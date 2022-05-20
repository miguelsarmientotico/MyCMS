import { deleteShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { parseTextArea } from 'api/Utils/ParseTextArea';
import { useSession } from 'next-auth/react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React from 'react';
import { MapPfd, ShapePfd } from 'types/map/Pfd';


interface PropsModalDeleteShape {
  visible: boolean;
  close: any;
  currentShape: MapPfd;
  deleteShape: any;
}
const ModalDeleteShape = ({ visible, close, currentShape,  deleteShape }: PropsModalDeleteShape) => {

  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={close} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={async () => {
        await deleteShape();
        close();
      }} />
    </React.Fragment>
  );

  return (
    <>
      <Dialog
        visible={visible}
        style={{ width: '450px' }}
        header="Confirmación"
        footer={footer}
        onHide={close}
        baseZIndex={10}
        draggable={false}
      >
        <div className="confirmation-content">
          <i className="pi pi-exclamation-triangle p-mr-3 mr-2" />
          ¿Estas Seguro de Eliminar este Registro?
          <div className='ml-5 mt-3'>Registro a eliminar: <b> {currentShape?.title}</b></div>
        </div>
      </Dialog>
    </>
  );
}

export default ModalDeleteShape;