import { deleteShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { parseTextArea } from 'api/Utils/ParseTextArea';
import { useSession } from 'next-auth/react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React from 'react';


interface PropsModalDeleteShape {
  visible: any;
  setViewModal: any;
  shapeSelected: any;
  setShapeSelected: any;
  setDisplayInfoSidebar: any;
  deleteShape: any;
}
const ModalDeleteShape = ({ visible, setViewModal, shapeSelected,  setShapeSelected, setDisplayInfoSidebar, deleteShape }: PropsModalDeleteShape) => {

  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={() => setViewModal(false)} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={async () => {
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
          <div className='ml-5 mt-3'>Registro a eliminar: <b> <div dangerouslySetInnerHTML={{ __html: parseTextArea(shapeSelected?.tag) }} /></b></div>
        </div>
      </Dialog>
    </>
  );
}

export default ModalDeleteShape;