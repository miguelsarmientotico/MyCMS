import React, { useState } from 'react'
import { Sidebar } from 'primereact/sidebar';
import { Dropdown } from 'primereact/dropdown';
import { Map } from 'types/ProcedureTypes';
import CanvasMap from '../CanvasMap';

type InfoPanelProps = {
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>,
  fullMaps: Map[]
  mapUrl:string,
}
const InfoPanel = ({ visible, setVisible, fullMaps, mapUrl }: InfoPanelProps) => {
  const [showInfoType, setShowInfoType] = useState<boolean>(false);
  const [selectedMap, setSelectedMap] = useState<Map>();
  const [image_url,setImageUrl] = useState(mapUrl)
  console.log(selectedMap)
  const header = (
    <div className="flex w-full">
      <i className="pi pi-send text-white" />
      <span className="text-white pl-1">
        Alarmas
      </span>

      <div className='flex justify-end ml-6'>
        <button className='text-white hover:shadow-side-level-link' onClick={() => { }}>
          <i className='pi pi-external-link p-1 rounded-xl' />
        </button>
      </div>
    </div>
  )
  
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
              <span className='flex-none text-shadow-titleMap'>Arbol de Navegación</span>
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
        <div className='mt-3 mb-2'>
          Seleccione plano de Alarmas:
        </div>
        <Dropdown
          value={selectedMap}
          options={fullMaps}
          optionLabel="title"
          scrollHeight='70%'
          style={{width:'100%'}}
          panelStyle={{width:'20%'}}
          placeholder={"Planos"}
          onChange={(e) => setSelectedMap(e.value)}
          // onMouseDown={() => setImageUrl(selectedMap.image_url)}
        />

      </Sidebar>
     {console.log(mapUrl)}
    </div>
  )
}

export default InfoPanel