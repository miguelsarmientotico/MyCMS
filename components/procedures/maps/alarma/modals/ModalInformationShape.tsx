import { parseTextArea } from "api/Utils/ParseTextArea"
import { ShapeButtonEdit, ShapeButtonDelete } from "components/elements/buttons/CustomButtonsShape"
import { Sidebar } from "primereact/sidebar"
import { useEffect, useState } from "react"
import ModalDeleteShape from "./ModalDeleteShape"
import ModalEditShape from "./ModalEditShape"

interface PropsModalInformationShape {
  displayInfoSidebar: any;
  setDisplayInfoSidebar: any;
  shapeSelected: any;
  setShapeSelected: any;
  deleteShape: any;
  edit: any;
  currentShape: any;
  visibleEdit: any;
  setVisibleEdit: any;
}
const ModalInformationShape = ({ displayInfoSidebar, setDisplayInfoSidebar, shapeSelected, setShapeSelected,  deleteShape, edit, currentShape, visibleEdit, setVisibleEdit }: PropsModalInformationShape) => {
  const [visibleDelete, setVisibleDelete] = useState(false)


  const close = () => {
    setDisplayInfoSidebar(false)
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
        <div className="p-3 text-xl text-right font-extrabold bg-pantone-325 text-white"> <div dangerouslySetInnerHTML={{ __html: parseTextArea(currentShape?.tag) }} /></div>
        <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">

          <span className="text-lg text-pantone-325 font-medium">Instrumentos</span>
          <div dangerouslySetInnerHTML={{ __html: currentShape?.instrument_shape }} />
          <span className="text-lg text-pantone-325 font-medium">Descripción</span>
          <div dangerouslySetInnerHTML={{ __html: currentShape?.description }} />
          <span className="text-lg text-pantone-325 font-medium">Causas</span>
          <div dangerouslySetInnerHTML={{ __html: currentShape?.cause_shape }} />
          <span className="text-lg text-pantone-325 font-medium">Solución</span>
          <div dangerouslySetInnerHTML={{ __html: currentShape?.solution_shape }} />
        </div>
        <div>
          <div className="text-right absolute bottom-3 right-10">
            <div className="flex-row space-x-2 ">
              <ShapeButtonEdit onClick={() => { setVisibleEdit(true) }} />
              <ShapeButtonDelete onClick={() => { setVisibleDelete(true) }} />
            </div>
          </div>
        </div>
        <ModalEditShape visible={visibleEdit} setViewModal={setVisibleEdit} edit={edit} currentShape={currentShape} />
        <ModalDeleteShape visible={visibleDelete} setViewModal={setVisibleDelete} shapeSelected={shapeSelected} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setDisplayInfoSidebar} deleteShape={deleteShape} />
      </Sidebar>
    </div>

  )
}

export default ModalInformationShape