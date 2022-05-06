import { Button } from "primereact/button"
import { Sidebar } from "primereact/sidebar"
import { useState } from "react"
import ModalDeleteShape from "./ModalDeleteShape"
import ModalDetailAction from "./actions/ModalDetailAction"
import { ShapeButtonDelete } from "components/elements/buttons/CustomButtonsShape"
import { ActionShape, ShapeLazo, TypeActionContent } from "types/map/MapShape"

interface PropsModalInformationShape {
  displayInfoSidebar: boolean;
  setDisplayInfoSidebar: (state: boolean) => void;
  deleteCoordenada: () => void;
  shape: ShapeLazo;
  actions: ActionShape[];
}

const empty = {
  id: 0,
  title: "",
  description: "",
  content: "",
  type_action: TypeActionContent.IMAGEN
}

const ModalInformationShape = ({ displayInfoSidebar, setDisplayInfoSidebar, deleteCoordenada, shape, actions }: PropsModalInformationShape) => {
  const [visibleDelete, setVisibleDelete] = useState(false)
  const [action, setAction] = useState<ActionShape>(empty);
  const [visibleAction, setVisibleAction] = useState(false);

  const close = () => {
    setDisplayInfoSidebar(false)
  }
  const openAction = (action: ActionShape) => {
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
        }}
        className="sidebar-admin">
        <div className="p-3 text-xl text-right font-extrabold bg-pantone-325 text-white">{shape?.tag}</div>
        <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">
          <span className="text-lg text-pantone-325 font-medium">Propósito</span>
          <div dangerouslySetInnerHTML={{ __html: shape?.description }} />
          <span className="text-lg text-pantone-325 font-medium">Estrategia</span>
          <div dangerouslySetInnerHTML={{ __html: shape?.cause_shape }} />
          <span className="text-lg text-pantone-325 font-medium">Control Automático</span>
          <div dangerouslySetInnerHTML={{ __html: shape?.solution_shape }} />
        </div>
        <div>
          {actions?.map((action: any) => {
            return <div className='mr-2 mb-2 inline-block'>    <Button label={action?.title} className="p-button-sm" onClick={() => openAction(action)}></Button></div>
          })}

        </div>
        <div className="text-right absolute bottom-5 right-10">

          <ShapeButtonDelete onClick={() => { setVisibleDelete(true) }} />
        </div>

        <ModalDeleteShape visible={visibleDelete} close={() => setVisibleDelete(false)} deleteCoordenada={deleteCoordenada} />
        <ModalDetailAction action={action} visible={visibleAction} close={() => setVisibleAction(false)} ></ModalDetailAction>

      </Sidebar>
    </div>

  )
}

export default ModalInformationShape