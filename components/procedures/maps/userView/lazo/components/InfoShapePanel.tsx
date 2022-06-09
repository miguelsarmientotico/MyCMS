import React, { useEffect, useState } from 'react'
import { Sidebar } from 'primereact/sidebar';
import { InformationLazo, Map } from 'types/ProcedureTypes';
import { Dialog } from 'primereact/dialog';
import { HeaderModal } from 'components/elements/modals/ComponentsModal';
import Image from 'next/image';
type InfoPanelShapeProps = {
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>,
  information?: InformationLazo,
   children?: any;
}
const InfoShapePanel = ({ information, visible, setVisible, children }: InfoPanelShapeProps) => {

  const [currentInfoAction, setCurrentInfoAction] = useState<any>();
  const [dialogVisible, setDialogVisible] = useState(false);

  const headerDetailAction = <HeaderModal className='text-xl' title={"Acción: " + currentInfoAction?.title} />
  return (
    <div className='sidebar-maps'>

      <Sidebar
        icons={() => (
          <React.Fragment >
            <div className="text-left text-white font-extrabold text-lg w-full flex">
              <span className='flex-none text-shadow-titleMap'>Lazos de Control</span>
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
        className="custom-sidebar-maps custom-sidebar-maps-footer">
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
                  <button className='p-2 bg-important-var2 text-white my-2 mx-3 rounded-md' onClick={() => {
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
            
          <Dialog  maximizable={true} dismissableMask={true} draggable={false} footer={< >  <div className='text-center' dangerouslySetInnerHTML={{ __html: currentInfoAction?.description + "" }} /></>} header={headerDetailAction} style={{ width: '80vw', height: "100vh" }} visible={dialogVisible} onHide={() => { setDialogVisible(false) }}>

            <div className='relative w-full h-full'>
              <Image src={currentInfoAction?.content} layout="fill" objectFit="contain" />
            </div >
            
          </Dialog>

        </div>
            {children}
      </Sidebar >
    </div >
  )
}

export default InfoShapePanel