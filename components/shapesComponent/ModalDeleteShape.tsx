import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React from 'react';

const ModalDeleteShape = ({visible, setViewModal, shapeSelected} : any) =>{
  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={setViewModal} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" />
    </React.Fragment>
  );
  return (
    <>
      <Dialog
        draggable={false}
        visible = {visible}
        style={{ width: '450px' }}
        header="Confirmación"
        closable = {false}
        footer={footer}
        onHide={setViewModal}
        baseZIndex={10}

      >
        <div className="confirmation-content">
          <i className="pi pi-exclamation-triangle p-mr-3 mr-2" />
          <span className=''>¿Está seguro que desea eliminar?</span><br/>
          <span className='text-pantone-325'>{shapeSelected.tag}</span>
        </div>
      </Dialog>

    </>
  );
}

export default ModalDeleteShape;