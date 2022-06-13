import React, { useEffect, useState } from 'react'
import { Sidebar } from 'primereact/sidebar';

type InfoPanelShapeProps = {
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>,
  information?: any;
  children?:any;
}
const InfoShapePanel = ({ information, visible, setVisible, children }: InfoPanelShapeProps) => {

  return (
    <div className='sidebar-maps'>

      <Sidebar
        icons={() => (
          <React.Fragment >
            <div className="text-left text-white font-extrabold text-lg w-full flex">
              <span className='flex-none text-shadow-titleMap'>Enclavamientos</span>
              <span className='flex justify-end w-full items-center text-shadow-titleMap cursor-pointer' onClick={() => { setVisible(false) }}>
                <i className='pi pi-chevron-left text-left' />
              </span>
            </div>
          </React.Fragment>
        )}
        showCloseIcon={false}
        visible={visible}
        position="left"
        onHide={() => setVisible(false)}
        modal={false}
        className="custom-sidebar-maps custom-sidebar-maps-footer"
       >
        <div className='mt-4'>
          <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">
            <span className="text-lg text-pantone-325 font-medium">Descripción</span>
            <div dangerouslySetInnerHTML={{ __html: information?.description }} />
            <span className="text-lg text-pantone-325 font-medium">Consecuencia</span>
            <div dangerouslySetInnerHTML={{ __html: information?.solution_shape }} />
            
          </div>
         
        </div>
          {children}
      </Sidebar>
    </div>
  )
}

export default InfoShapePanel