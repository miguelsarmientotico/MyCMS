import { deleteShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useSession } from 'next-auth/react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React from 'react';

const ModalDeleteShape = ({ visible, setViewModal, shapeSelected, shapes, setShapes, setShapeSelected, setDisplayInfoSidebar, deleteShape }: any) => {
  const { data: session, status } = useSession()

  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={() => setViewModal(false)} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={async() => {

        await deleteShape();
        setShapeSelected(null);
        setDisplayInfoSidebar(false)
        setViewModal(false)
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
        onHide={() => setViewModal(false)}
        baseZIndex={10}
        draggable={false}
      >
        <div className="confirmation-content">
          <i className="pi pi-exclamation-triangle p-mr-3 mr-2" />
          ¿Estas Seguro de Eliminar este Registro?
          <div className='ml-5 mt-3'>Registro a eliminar: <b>{shapeSelected?.tag}</b></div>
        </div>
      </Dialog>
    </>
  );
}

export default ModalDeleteShape;