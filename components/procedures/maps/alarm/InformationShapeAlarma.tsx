import { Sidebar } from "primereact/sidebar"
import { useState } from "react"
import ModalDeleteShape from "../Custom/ModalDeleteShape"
import ModalEditShape from "./EditShapeAlarma"

const ModalInformationShape = ({ displayInfoSidebar, setDisplayInfoSidebar, shapeSelected, shapes, setShapes, setShapeSelected }: any) => {
  const [visibleDelete, setVisibleDelete] = useState(false)
  const [visibleEdit, setVisibleEdit] = useState(false)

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
        <div className="p-3 text-xl text-right font-extrabold bg-pantone-325 text-white rounded-md">{shapeSelected?.tag}</div>
        <div className="mt-4 mb-4 pb-2 border-t-4 border-b-2 border-var2-pantone-inco">
          <div className="text-lg text-pantone-325 font-medium underline">Instrumentos:</div>
            <div dangerouslySetInnerHTML={{ __html: shapeSelected?.instrument_shape }} />
          <div className="text-lg text-pantone-325 font-medium pt-2 underline">Descripción:</div>
            <div dangerouslySetInnerHTML={{ __html: shapeSelected?.description }} />
          <div className="text-lg text-pantone-325 font-medium pt-2 underline">Causas:</div>
            <div dangerouslySetInnerHTML={{ __html: shapeSelected?.cause_shape }} />
          <div className="text-lg text-pantone-325 font-medium pt-2 underline">Solución:</div>
            <div dangerouslySetInnerHTML={{ __html: shapeSelected?.solution_shape }} />
        </div>
        <div className="text-right">
          <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2' onClick={() => { setVisibleEdit(true) }}> Editar </button>
          <button className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2' onClick={() => { setVisibleDelete(true) }}> Eliminar </button>
        </div>
        <ModalEditShape visible={visibleEdit} setViewModal={setVisibleEdit} shapeSelected={shapeSelected} shapes={shapes} setShapes={setShapes} setShapeSelected={setShapeSelected} />
        <ModalDeleteShape visible={visibleDelete} setViewModal={setVisibleDelete} shapeSelected={shapeSelected} shapes={shapes} setShapes={setShapes} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setDisplayInfoSidebar} />
      </Sidebar>
    </div>

  )
}

export default ModalInformationShape