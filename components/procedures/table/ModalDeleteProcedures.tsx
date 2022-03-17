import React, { useState, useRef, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';



const ModalDeleteProcedures = ({ selectedCategories, deleteCategoriesDialog, hideDeleteCategoriesDialog, deleteSelectedCategories }: any) => {


  const deleteCategoriesDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={hideDeleteCategoriesDialog} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={deleteSelectedCategories} />
    </React.Fragment>
  );

  return (
    <>
      <Dialog
        draggable={false}
        visible={selectedCategories && deleteCategoriesDialog}
        style={{ width: '450px' }}
        header="Confirmación"
        modal
        footer={deleteCategoriesDialogFooter}
        onHide={hideDeleteCategoriesDialog}
        baseZIndex={10}
      >
        <div className="confirmation-content">
          <i className="pi pi-exclamation-triangle p-mr-3 mr-2" />
          <span className=''>  ¿Estas Seguro de Eliminar estos registros: {selectedCategories.length}? </span>
          {selectedCategories.map((item: any) => {
            return <p>- {item.name}</p>
          })}
        </div>
      </Dialog>

    </>
  );
}

export default ModalDeleteProcedures;
