import { Sidebar } from "primereact/sidebar"
import React from "react"

type InfoPanelProps = {
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>,
  shapeSelected: any
}

const InfoShape = ({visible, setVisible,shapeSelected} : InfoPanelProps) =>{
  return (
    <div className='sidebar-maps'>
      <div className={`z-1000 h-10/12 bg-gray-50 rounded-r-md w-10 ${visible ? 'hidden' : 'fixed'}`} style={{ top: '15%' }}>
        <div className='w-10 h-10 hover:bg-gray-300 cursor-pointer flex justify-center items-center rounded-tr-md' onClick={() => { setVisible(true) }}>
          <i className='pi pi-bars text-gray-800' style={{ fontSize: '1rem' }} />
        </div>
        
      </div>
      <Sidebar
        icons={() => (
          <React.Fragment >
            <div className="text-left text-white font-extrabold text-lg w-full flex">
              <span className='flex-none text-shadow-titleMap'>{shapeSelected?.tag}</span>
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
        style={{
          height: '83.1%',
          top: '6%',
          width: '25%',
          'box-shadow': '0 0 6px 2px rgba(92, 195, 192)',
          'border-radius': '10px',
        }}>
        <div className="mt-4 mb-4 pb-2 border-t-4 border-b-2 border-var2-pantone-inco">
          <div className="text-lg text-pantone-325 font-medium underline">Instrumentos:</div>
            <div dangerouslySetInnerHTML={{ __html: shapeSelected?.instrument_shape }} />
          <div className="text-lg text-pantone-325 font-medium pt-2 underline">Descripción:</div>
            <div dangerouslySetInnerHTML={{ __html: shapeSelected?.description }} />
          <div className="text-lg text-pantone-325 font-medium pt-2 underline">Causas:</div>
            <div dangerouslySetInnerHTML={{ __html: shapeSelected?.cause_shape }} />
          <div className="text-lg text-pantone-325 font-medium pt-2 underline">Solución:</div>
            <div dangerouslySetInnerHTML={{ __html: shapeSelected?.solution_shape }} />
        </div>
      </Sidebar>
      
    </div>
  )
}
export default InfoShape