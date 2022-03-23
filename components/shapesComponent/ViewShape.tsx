import React, { useEffect, useState } from 'react'
import { Sidebar } from 'primereact/sidebar';

const ViewShape = () => {
  const [visible, setVisible] = useState(false)

  return (
    <div>
      <div className="fixed top-1/2 left-5 z-100" onClick={() => { setVisible(true) }}>
        <i className="pi pi-th-large text-white bg-var2-pantone-inco p-2 rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer"
          style={{ 'fontSize': '1.5em' }}
        />
      </div>
      <div className="side-acordion-bar">
      <Sidebar
          icons={() => (
            <React.Fragment>
              <div className="text-left pr-16 text-colorfont font-extrabold text-lg">
                INFORMACION DE SHAPE
              </div>
            </React.Fragment>
          )}
          className="p-sidebar-md "
          visible={visible}
          position="left"
          onHide={() => setVisible(false)}
          style={{ height: '90%', 'box-shadow': '0 0 6px 2px rgba(92, 195, 192)', 'border-radius': '5px' }}
        >
          <div className="mt-2 flex flex-col space-y-1">
           {/* Contenido de Shapes */}
          </div>
        </Sidebar>
      </div>
    </div>
  )
}

export default ViewShape