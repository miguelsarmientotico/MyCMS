import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { ActionShape } from "types/map/MapShape";

interface PropsModalDetailMapAction {
  visible: boolean;
  close: ()=>void;
  action: ActionShape;
}
const ModalDetailMapAction = ({ action, visible, close }: PropsModalDetailMapAction) => {

  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
      </div>
    );
  }

  return (
    <Dialog dismissableMask={true} draggable={false} header={action?.title} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
      <div className='space-y-3 '>
        <div className='flex items-center justify-center align-center'>
          <div className='flex items-center justify-center align-center' style={{ minHeight: "24rem" }}><img src={action?.content} /></div>
        </div>
      </div>
      <hr className="my-2"></hr>
      <div className="col-span-3 text-gray-500"> <div dangerouslySetInnerHTML={{ __html: action?.description }} /></div>
    
    </Dialog>
  )
}

export default ModalDetailMapAction
