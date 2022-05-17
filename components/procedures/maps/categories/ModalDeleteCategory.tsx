import React, { useState, useRef, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';


interface PropsModalDeleteCategory {
  items: any[];
  itemLabel: string;
  visible: boolean;
  close: any;
  deleteSelectedData: any;
}
const ModalDeleteCategory = ({ items, itemLabel, visible, close, deleteSelectedData }: PropsModalDeleteCategory) => {

  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={close} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={() => deleteSelectedData(items)} />
    </React.Fragment>
  );

  
  return (
    <>
      <Dialog
        draggable={false}
        visible={items && visible}
        style={{ width: '450px' }}
        header="Confirmación"
        modal
        footer={footer}
        onHide={close}
        baseZIndex={10}
      >
        <div className="confirmation-content">
          <i className="pi pi-exclamation-triangle p-mr-3 mr-2" />
          <span className=''> Estas categorias no tienen Formas asociados, se eliminaran. ¿Estas seguro que deseas continuar? </span>
          <div className='ml-5 mt-3'>
            <p><b>Registros a eliminar {items.length}:</b></p>
            {items.map((item: any) => {
              return <p>- {item[itemLabel]}</p>
            })}
          </div>

        </div>
      </Dialog>

    </>
  );
}

export default ModalDeleteCategory;
