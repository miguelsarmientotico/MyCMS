import React from 'react'
import { Sidebar } from 'primereact/sidebar';

type InfoPanelShapeProps = {
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>,
  information?: any;
}
const InfoShapePanel = ({ information, visible, setVisible }: InfoPanelShapeProps) => {

  return (
    <div className='sidebar-maps'>

      <Sidebar
        icons={() => (
          <React.Fragment >
            <div className="text-left text-white font-extrabold text-lg w-full flex p-2">
              <span className='flex-none text-shadow-titleMap'>ALARMAS</span>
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
        className="sidebar-maps"
        style={{ height: '83.1%', 'box-shadow': '0 0 6px 2px rgba(92, 195, 192)', 'border-radius': '10px', top: '6%', width: '25%' }}>
        <div className='mt-4'>
          <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">
            <span className="text-lg text-pantone-325 font-medium">Instrumentos:</span>
            <div dangerouslySetInnerHTML={{ __html: information?.instrument_shape + "" }} />
            <span className="text-lg text-pantone-325 font-medium">Descripción:</span>
            <div dangerouslySetInnerHTML={{ __html: information?.description + "" }} />
            <span className="text-lg text-pantone-325 font-medium">Causas:</span>
            <div dangerouslySetInnerHTML={{ __html: information?.cause_shape + "" }} />
            <span className="text-lg text-pantone-325 font-medium">Consecuencias:</span>
            <div dangerouslySetInnerHTML={{ __html: information?.solution_shape + "" }} />
          </div>
        </div>
      </Sidebar>
    </div>
  )
}

export default InfoShapePanel