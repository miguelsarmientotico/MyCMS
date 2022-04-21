import { Button } from "primereact/button"
import { Sidebar } from "primereact/sidebar"
import { useState } from "react"
import ModalDeleteShape from "./modals/ModalDeleteShape"
import ModalDetailAction from "./modals/actions/ModalDetailAction"
import { ShapeButtonDelete } from "components/elements/buttons/CustomButtonsShape"

interface PropsModalInformationShape {
  displayInfoSidebar: any;
  setDisplayInfoSidebar: any;
  shapeSelected: any;
  setShapeSelected: any;
  coordenadas: any;
  deleteCoordenada: any;
  infoShape: any;
  actions: any;
}

const ModalInformationShape = ({ displayInfoSidebar, setDisplayInfoSidebar, shapeSelected, setShapeSelected, coordenadas, deleteCoordenada, infoShape, actions }: PropsModalInformationShape) => {
  const [visibleDelete, setVisibleDelete] = useState(false)
  const [action, setAction] = useState<any>();
  const [visibleAction, setVisibleAction] = useState(false);

  const close = () => {
    setDisplayInfoSidebar(false)
  }
  const openAction = (action: any) => {
    setAction(action);
    setVisibleAction(true);
  }

  return (
    <div>
      <Sidebar
        visible={displayInfoSidebar} //se pueda observar el modal
        onHide={close}
        closeOnEscape={true} //al presionar escape para cerrar modal
        modal={false} //sombrea de modal
        showCloseIcon={false} // icono de X para cerrar modal
        style={{
          width: '35vw',
          height: '85vh',
          borderRadius: '0px 10px 10px 0px',
          border: '1px solid #CECECE',
          backgroundColor: "#F0F0F0"
        }}>
        <div className="p-3 text-xl text-right font-extrabold bg-pantone-325 text-white">{infoShape?.tag}</div>
        <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">
          <span className="text-lg text-pantone-325 font-medium">Propósito</span>
          <div dangerouslySetInnerHTML={{ __html: infoShape?.description }} />
          <span className="text-lg text-pantone-325 font-medium">Estrategia</span>
          <div dangerouslySetInnerHTML={{ __html: infoShape?.cause_shape }} />
          <span className="text-lg text-pantone-325 font-medium">Control Automático</span>
          <div dangerouslySetInnerHTML={{ __html: infoShape?.solution_shape }} />
        </div>
        <div>
          {actions?.map((action: any) => {
            return <div className='mr-2 mb-2 inline-block'>    <Button label={action?.title} className="p-button-sm" onClick={() => openAction(action)}></Button></div>
          })}

        </div>
        <div className="text-right absolute bottom-5 right-10">
          
          <ShapeButtonDelete onClick={() => { setVisibleDelete(true) }} />
        </div>

        <ModalDeleteShape visible={visibleDelete} setViewModal={setVisibleDelete} shapeSelected={shapeSelected} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setDisplayInfoSidebar} coordenadas={coordenadas} deleteCoordenada={deleteCoordenada} />
        <ModalDetailAction action={action} visible={visibleAction} close={() => setVisibleAction(false)} ></ModalDetailAction>
          
      </Sidebar>
    </div>

  )
}

export default ModalInformationShape