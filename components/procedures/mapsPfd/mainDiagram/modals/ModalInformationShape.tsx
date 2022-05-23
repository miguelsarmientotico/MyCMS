import { parseTextArea } from "api/Utils/ParseTextArea"
import { CustomButtonShowLink, CustomButtonShowLinkBlank } from "components/elements/buttons/CustomButtonActionsBody"
import { ShapeButtonEdit, ShapeButtonDelete } from "components/elements/buttons/CustomButtonsShape"
import { Sidebar } from "primereact/sidebar"
import { useEffect, useState } from "react"
import { ShapeAlarm, ShapeAlarmUpdate } from "types/map/MapShape"
import { DiagramaMainPfdUpdate, MapPfd, ShapePfd, ShapePfdUpdate } from "types/map/Pfd"
import ModalDeleteShape from "./ModalDeleteShape"
import ModalEditShape from "./ModalEditShape"

interface PropsModalInformationShape {
  visible: boolean;
  close: () => void;
  deleteShape: any;
  edit: (id: number, shape: DiagramaMainPfdUpdate) => void;
  currentShape: MapPfd;
  visibleEdit: boolean;
  setVisibleEdit: any;
}
const ModalInformationShape = ({ visible, close, deleteShape, edit, currentShape, visibleEdit, setVisibleEdit }: PropsModalInformationShape) => {
  const [visibleDelete, setVisibleDelete] = useState(false)


  return (
    <div>
      <ModalEditShape visible={visibleEdit} close={() => setVisibleEdit(false)} edit={edit} currentShape={currentShape} />
      <Sidebar
        visible={visible} //se pueda observar el modal
        onHide={close}
        closeOnEscape={true} //al presionar escape para cerrar modal
        modal={false} //sombrea de modal
        showCloseIcon={false} // icono de X para cerrar modal
        style={{
          width: '35vw',
          minWidth: "200px",
          maxWidth: "400px",
          height: '85vh',
          borderRadius: '0px 10px 10px 0px',
          border: '1px solid #CECECE',
          backgroundColor: "#F0F0F0"
        }}
        className="sidebar-admin">

        <div className="px-3 py-1 text-lg  text-right font-bold bg-pantone-325 text-white">

          <div dangerouslySetInnerHTML={{ __html: parseTextArea(currentShape?.title) }} />
        </div>

        <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">

          <div className="text-lg text-pantone-325 font-medium">Plano</div>
          <CustomButtonShowLinkBlank href={{ pathname: "" }}
            label="Ver diagrama"
            />

        </div>
        <div>
          <div className="text-right ">
            <div className="flex-row space-x-2 ">
              <ShapeButtonEdit onClick={() => { setVisibleEdit(true) }} />
              <ShapeButtonDelete onClick={() => { setVisibleDelete(true) }} />
            </div>
          </div>
        </div>

        <ModalDeleteShape visible={visibleDelete} close={() => setVisibleDelete(false)} currentShape={currentShape} deleteShape={deleteShape} />
      </Sidebar>
    </div>

  )
}

export default ModalInformationShape