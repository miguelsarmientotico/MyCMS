import { ShapeButtonEdit, ShapeButtonDelete } from "components/elements/buttons/CustomButtonsShape"
import { info } from "console"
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
  shapesInfo: any;
}
const ModalInformationShape = ({ displayInfoSidebar, setDisplayInfoSidebar, shapeSelected, setShapeSelected, deleteShape, edit, currentShape, visibleEdit, setVisibleEdit, shapesInfo }: PropsModalInformationShape) => {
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
          width: '300px',
          height: '85vh',
          borderRadius: '0px 10px 10px 0px',
          border: '1px solid #CECECE',
          backgroundColor: "#F0F0F0"
        }}
        className="sidebar-admin"
      >
        <div className="p-3 text-xl text-right font-extrabold bg-pantone-325 text-white">{currentShape?.tag}</div>
        <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">

          <span className="text-lg text-pantone-325 font-medium">Formas Asociadas</span>
          <ul>
            {
              currentShape?.shapes_parents?.map((value: any) => {
                let index = shapesInfo.findIndex((info: any) => info.id == value);
                if (index != -1) {
                  let shapeInfo = shapesInfo[index];
                  return <li>{shapeInfo.item_shape}</li>
                }
                return null
              })
            }

          </ul>
        </div>
        <div>
          <div className="text-right absolute bottom-3 right-10">
            <div className="flex-row space-x-2 ">
              <ShapeButtonEdit onClick={() => { setVisibleEdit(true) }} />
              <ShapeButtonDelete onClick={() => { setVisibleDelete(true) }} />
            </div>
          </div>
        </div>
        <ModalEditShape visible={visibleEdit} setViewModal={setVisibleEdit} edit={edit} currentShape={currentShape} shapesInfo={shapesInfo} />
        <ModalDeleteShape visible={visibleDelete} setViewModal={setVisibleDelete} shapeSelected={shapeSelected} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setDisplayInfoSidebar} deleteShape={deleteShape} />
      </Sidebar>
    </div>

  )
}

export default ModalInformationShape