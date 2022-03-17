import React, { useState, useRef, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';


const ModalDeleteProcedure = ({ procedure, deleteProcedureDialog, deleteProcedure, hideDeleteProcedureDialog }: any) => {


  const deleteProcedureDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={hideDeleteProcedureDialog} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={deleteProcedure} />
    </React.Fragment>
  );

  return (
    <>
      <Dialog
        visible={deleteProcedureDialog}
        style={{ width: '450px' }}
        header="Confirmación"
        modal
        footer={deleteProcedureDialogFooter}
        onHide={hideDeleteProcedureDialog}
        baseZIndex={10}
        draggable={false}
      >
        <div className="confirmation-content">
          <i className="pi pi-exclamation-triangle p-mr-3 mr-2" />
          ¿Estas Seguro de Eliminar este Registro: <b>{procedure.name}</b>?
        </div>
      </Dialog>

    </>
  );
}

export default ModalDeleteProcedure;
