import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"

const ModalDetailAction = ({ action, visible, close }: any) => {



  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
      </div>
    );
  }

  return (
    <Dialog dismissableMask={true} draggable={false} header={"Action"} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>

      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Título</div>
        <div className="col-span-3 text-gray-500">{action?.title}</div>
      </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Descripción</div>
        <div className="col-span-3 text-gray-500"> <div dangerouslySetInnerHTML={{ __html: action?.description }} /></div>
      </div>
      <hr className="my-4"></hr>
      <div className='space-y-3 bg-gray-100'>
        <div className='flex items-center justify-center align-center'>

          <div className='flex items-center justify-center align-center' style={{ minHeight: "24rem" }}><img src={action?.content} /></div>


        </div>
       
      </div>


    </Dialog>
  )
}

export default ModalDetailAction
