import { deleteShape } from 'api/FetchData/maps_shapes/ShapesFetch';
import { useSession } from 'next-auth/react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React from 'react';

const ModalDeleteShape = ({ visible, setViewModal, shapeSelected, shapes, setShapes, setShapeSelected, setDisplayInfoSidebar }: any) => {
  const { data: session, status } = useSession()

  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={() => setViewModal(false)} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={async () => {
        const newArray = shapes.filter((sItem: any) => sItem.id !== shapeSelected.id);
        console.log("filter", newArray)
        setShapes(newArray);
        await deleteShape(shapeSelected.id, session?.accessToken);
        setShapeSelected(null);
        setDisplayInfoSidebar(false)
        setViewModal(false)
      }} />
    </React.Fragment>
  );

  return (
    <>
      <Dialog
        draggable={false}
        visible={visible}
        style={{ width: '400px', height: '250px', }}
        header="Confirmación"
        closable={false}
        footer={footer}
        onHide={() => setViewModal(false)}
        baseZIndex={10}
      >
        <div className="confirmation-content">
          <i className="pi pi-exclamation-triangle mr-3" />
          <span className=''>¿Está seguro que desea eliminar?</span><br />
          <div className='text-pantone-325 p-2 text-center font-semibold'>{shapeSelected?.tag}</div>
        </div>
      </Dialog>
    </>
  );
}

export default ModalDeleteShape;