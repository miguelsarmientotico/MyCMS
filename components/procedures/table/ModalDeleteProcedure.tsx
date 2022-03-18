import React, { useState, useRef, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';


const ModalDeleteProcedure = ({ procedure, visible, deleteData, close }: any) => {


  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={close} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={deleteData} />
    </React.Fragment>
  );

  return (
    <>
      <Dialog
        visible={visible}
        style={{ width: '450px' }}
        header="Confirmación"
        modal
        footer={footer}
        onHide={close}
        baseZIndex={10}
        draggable={false}
      >
        <div className="confirmation-content">
          <i className="pi pi-exclamation-triangle p-mr-3 mr-2" />
          ¿Estas Seguro de Eliminar este Registro?
          <div className='ml-5 mt-3'>Registro a eliminar: <b>{procedure.name}</b></div>
        </div>
      </Dialog>

    </>
  );
}

export default ModalDeleteProcedure;
