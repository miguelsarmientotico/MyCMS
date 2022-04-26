import React, { useEffect, useState } from 'react'
import { Sidebar } from 'primereact/sidebar';
import { InformationLazo, Map } from 'types/ProcedureTypes';
import { Dialog } from 'primereact/dialog';
type InfoPanelShapeProps = {
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>,
  information?: InformationLazo
}
const InfoShapePanel = ({ information, visible, setVisible }: InfoPanelShapeProps) => {

  const [currentInfoAction, setCurrentInfoAction] = useState<any>();
  const [dialogVisible, setDialogVisible] = useState(false);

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
        className="sidebar-maps"
        style={{ height: '83.1%', 'box-shadow': '0 0 6px 2px rgba(92, 195, 192)', 'border-radius': '10px', top: '6%', width: '25%' }}>
        <div className='mt-4'>
          <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">
            <span className="text-lg text-pantone-325 font-medium">Propósito</span>
            <div dangerouslySetInnerHTML={{ __html: information?.purpose + "" }} />
            <span className="text-lg text-pantone-325 font-medium">Estrategia</span>
            <div dangerouslySetInnerHTML={{ __html: information?.strategy + "" }} />
            <span className="text-lg text-pantone-325 font-medium">Control Automático</span>
            <div dangerouslySetInnerHTML={{ __html: information?.autoControl + "" }} />
          </div>
          <div className='flex flex-wrap'>
            {
              information?.actions?.map((action: any) => {
                return (
                  <button className='p-2 bg-important-var2 text-white mx-3 rounded-md' onClick={() => {
                    setCurrentInfoAction(action);
                    setDialogVisible(true)
                  }}
                  >
                    {action.title}
                  </button>
                )
              })
            }
          </div>

          <Dialog dismissableMask={true} draggable={false} footer={<></>} header={"Acción: " + currentInfoAction?.title} style={{ width: '80vw' }} visible={dialogVisible} onHide={() => { setDialogVisible(false) }}>
            <img src={currentInfoAction?.content} alt="" width='100%' height={'auto'} />
            <div dangerouslySetInnerHTML={{ __html: currentInfoAction?.description + "" }} />
          </Dialog>

        </div>

      </Sidebar>
    </div>
  )
}

export default InfoShapePanel