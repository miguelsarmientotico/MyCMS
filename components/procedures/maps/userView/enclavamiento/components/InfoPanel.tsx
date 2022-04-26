import React, { useEffect, useState } from 'react'
import { Sidebar } from 'primereact/sidebar';
import Select from 'react-select'
import { Map } from 'types/ProcedureTypes';
type InfoPanelProps = {
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>,
  mapas?: Map[],
  currentMap: Map | undefined | null,
  setCurrentMap: React.Dispatch<React.SetStateAction<Map | undefined | null>>,
  requestShape: Function
}
const InfoPanel = ({ visible, setVisible, mapas, currentMap, setCurrentMap, requestShape }: InfoPanelProps) => {
  
  useEffect(() => {
    requestShape();
  }, [currentMap])


  return (
    <div className='sidebar-maps'>
      <div className={`z-1000 h-10/12 bg-gray-50 rounded-r-md w-10 ${visible ? 'hidden' : 'fixed'} shadow-navbtn`} style={{ top: '15%' }}>
        <div className='w-10 h-10 hover:bg-gray-300 cursor-pointer flex justify-center items-center rounded-tr-md' onClick={() => { setVisible(true) }}>
          <i className='pi pi-bars text-gray-800' style={{ fontSize: '1rem' }} />
        </div>
      </div>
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
        className="sidebar-maps"
        style={{ height: '83.1%', 'box-shadow': '0 0 6px 2px rgba(92, 195, 192)', 'border-radius': '10px', top: '6%', width: '25%' }}>
        <div className='mt-4'>
          <div>Seleccione plano de Enclavamientos:</div>
          <Select
            options={mapas}
            value={currentMap}
            onChange={(e) => {
              setCurrentMap(e)
            }}
            getOptionLabel={(e) => e.title}
            getOptionValue={(e) => e.id + ""}
            placeholder="Seleccione el mapa"
            noOptionsMessage={() => { return <div>No se encontraron incidencias</div> }}
          />
        </div>

      </Sidebar>
    </div>
  )
}

export default InfoPanel