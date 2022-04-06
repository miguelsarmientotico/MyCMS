import { Sidebar } from "primereact/sidebar"
import { useState } from "react"
import ModalDeleteShape from "./ModalDeleteShape"
import ModalEditShape from "./ModalEditShape"

const ModalInformationShape = ({ visible, setViewModal }: any) => {
  const [visibleDelete, setVisibleDelete] = useState(false)
  const [visibleEdit, setVisibleEdit] = useState(false)

  const hideDelete = ()=>{
    setVisibleDelete(false)
  }
  const hideEdit = ()=>{
    setVisibleEdit(false)
  }

  const close = () => {
    setViewModal(false)
  }
  let shapeSelected = {
    shape: [],
    color: "#8b0002",
    item: "formik.values.item",
    instruments: "formik.values.isntruments",
    tag: "formik.values.tag",
    description: "formik.values.descriptionformik.values.description formik.values.description formik.values.description formik.values.description formik.values.descriptionformik.values.descriptionformik.values.descriptionformik.values.descriptionformik.values.description",
    causes_shape: "formik.values.causes_shape formik.values.description formik.values.description  formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description formik.values.causes_shape formik.values.description formik.values.description ",
    solution_shape: "formik.values.solution_shape"
  }

  return (
    <div>
      <Sidebar
        visible={visible} //se pueda observar el modal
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
        <div className="p-3 text-xl text-right font-extrabold bg-pantone-325 text-white">Shape: {shapeSelected.tag}</div>
        <div className="mt-4 mb-4 border-t-4 border-b-2 border-var2-pantone-inco">
          <span className="text-lg text-pantone-325 font-medium">Instrumentos</span>
          <p>
            {shapeSelected.instruments}
          </p>
          <span className="text-lg text-pantone-325 font-medium">Descripción</span>
          <p>
            {shapeSelected.description}
          </p>
          <span className="text-lg text-pantone-325 font-medium">Causas</span>
          <p>
            {shapeSelected.causes_shape}
          </p>
          <span className="text-lg text-pantone-325 font-medium">Solución</span>
          <p>
            {shapeSelected.solution_shape}
          </p>
        </div>
        <div>
            <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-2 m-2'
              onClick={() => {
                setVisibleEdit(true)
              }} >
              Editar
            </button>
            <button className='text-white bg-red-500 rounded-md hover:bg-red-600 p-2 m-2'
              onClick={() => {
                setVisibleDelete(true)
               }} >
              Eliminar
            </button>
               <ModalEditShape visible = {visibleEdit} setViewModal={hideEdit} shapeSelected = {shapeSelected}/>
              <ModalDeleteShape visible = {visibleDelete} setViewModal={hideDelete} shapeSelected = {shapeSelected}/>
          </div>
      </Sidebar>
    </div>
  )
}

export default ModalInformationShape