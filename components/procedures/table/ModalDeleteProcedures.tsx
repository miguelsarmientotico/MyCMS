import React, { useState, useRef, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';



const ModalDeleteProcedures = ({ selectedItems, visible, close, deleteSelectedData }: any) => {


  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={close} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={deleteSelectedData} />
    </React.Fragment>
  );

  return (
    <>
      <Dialog
        draggable={false}
        visible={selectedItems && visible}
        style={{ width: '450px' }}
        header="Confirmación"
        modal
        footer={footer}
        onHide={close}
        baseZIndex={10}
      >
        <div className="confirmation-content">
          <i className="pi pi-exclamation-triangle p-mr-3 mr-2" />
          <span className=''>  ¿Estas Seguro de Eliminar estos registros? </span>
          <div className='ml-5 mt-3'>
            <p><b>Registros a eliminar {selectedItems.length}:</b></p>
            {selectedItems.map((item: any) => {
              return <p>- {item.name}</p>
            })}
          </div>

        </div>
      </Dialog>

    </>
  );
}

export default ModalDeleteProcedures;
