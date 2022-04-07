import { Sidebar } from "primereact/sidebar"

const ModalInformationShape = ({ visible, setViewModal, shapeSelected }: any) => {
  const close = () => {
    setViewModal(false)
  }

  return (
    <div>
      <Sidebar
        visible={visible}
        onHide={close}
        showCloseIcon={true}
        style={{
          width: '25vw',
          height: '85vh',
          borderRadius: '0px 10px 10px 0px',
        }}>
        <div className="p-4 text-xl text-right font-extrabold text-pantone-325 ">Informacion de Shape 01</div>
        <div className="h-4/5">
          <span className="text-lg text-pantone-325 font-medium">{shapeSelected?.tag}</span>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi optio nulla ea doloribus laboriosam nihil quis obcaecati ipsam tempore, libero omnis consequuntur cupiditate! Alias cum veniam, iusto nihil repellendus praesentium.
          </p>
        </div>
      </Sidebar>
    </div>
  )
}

export default ModalInformationShape