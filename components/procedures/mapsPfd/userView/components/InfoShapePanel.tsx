import { Sidebar } from "primereact/sidebar";
import React from 'react'
import { Shape } from "types/ShapeType";

type InfoPanelShapeProps = {
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>,
  information?: Shape;
}
const InfoShapePanel = ({ information, visible, setVisible }: InfoPanelShapeProps) => {

  return (
    <div className='sidebar-maps'>

      <Sidebar
        icons={() => (
          <React.Fragment >
            <div className="text-left text-white font-extrabold text-lg w-full flex p-2">
              <span className='text-shadow-titleMap w-full'>{information?.name}</span>
              <span className='flex justify-end items-center text-shadow-titleMap cursor-pointer ml-1' onClick={() => { setVisible(false) }}>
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
        className="custom-sidebar-maps"
      >
        <div className='mt-4'>
          <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">
            <span className="text-lg text-pantone-325 font-medium">Descripción:</span>
            <div dangerouslySetInnerHTML={{ __html: `${information?.description}` }} />
          </div>
        </div>
      </Sidebar>
    </div>
  )
}

export default InfoShapePanel