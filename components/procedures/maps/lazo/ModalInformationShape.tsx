import { Sidebar } from "primereact/sidebar"
import { useState } from "react"
import ModalDeleteShape from "./ModalDeleteShape"
import ModalEditShape from "./ModalEditShape"

const ModalInformationShape = ({ displayInfoSidebar, setDisplayInfoSidebar, shapeSelected, shapes, setShapes, setShapeSelected, coordenadas, deleteCoordenada, infoShape, setInfoShape }: any) => {
  const [visibleDelete, setVisibleDelete] = useState(false)
  const [visibleEdit, setVisibleEdit] = useState(false)

  const close = () => {
    setDisplayInfoSidebar(false)
  }

  const editShape = (shape: any) => {
    setInfoShape(shape);
    setVisibleEdit(false);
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
          <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2' onClick={() => { setVisibleEdit(true) }}> Editar </button>
          <button className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2' onClick={() => { setVisibleDelete(true) }}> Eliminar </button>
        </div>
        <ModalEditShape
          shape={infoShape}
          visible={visibleEdit}
          editShape={editShape}
          close={() => setVisibleEdit(false)} />
        <ModalDeleteShape visible={visibleDelete} setViewModal={setVisibleDelete} shapeSelected={shapeSelected} shapes={shapes} setShapes={setShapes} setShapeSelected={setShapeSelected} setDisplayInfoSidebar={setDisplayInfoSidebar} coordenadas={coordenadas} deleteCoordenada={deleteCoordenada} />
      </Sidebar>
    </div>

  )
}

export default ModalInformationShape