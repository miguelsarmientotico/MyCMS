import { HeaderModal } from "components/elements/modals/ComponentsModal";
import Image from "next/image";
import { Accordion, AccordionTab } from "primereact/accordion";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useState } from "react";
import ReactPlayer from "react-player";
import { EquipmentPart } from "types/equipment/EquipmentPart";


const ModalMultimedia = ({ multimedia, visible, close }: any) => {

  return <Dialog dismissableMask={true} draggable={false} header="Recurso Multimedia" visible={visible} className='w-11/12 md:w-7/12 m-5' onHide={close}>
    <div className='space-y-3 bg-gray-100'>
      <div className='flex items-center justify-center align-center'>
        {
          multimedia.tipo == 0 ?
            <ReactPlayer url={multimedia.link} controls={true} width="100%" height="100%" className=""></ReactPlayer>
            :
            <div className='flex items-center justify-center align-center' style={{ minHeight: "24rem" }}><img src={multimedia.link} /></div>
        }
      </div>
      <div className='flex m-3 p-3 absolute bottom-0 right-0'>
        <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-1 m-2'
          onClick={close}>
          Cerrar
        </button>
      </div>
    </div>
  </Dialog>
}

interface PropsModalDetailEquipment {
  equipment: EquipmentPart;
  visible: boolean;
  close: () => void;
}
const ModalDetailEquipment = ({ equipment, visible, close }: PropsModalDetailEquipment) => {

  const [multimedia, setMultimedia] = useState({ link: '', tipo: 0 })
  const [displayMultimedia, setDisplayMultimedia] = useState(false);

  const checkValidDate = (input: string | undefined | null) => {
    if (input != null && input) {
      if (input.trim() != "")
        return true;
    }
    return false;
  }

  const classInactive = (active: boolean) => {
    return active ? "cursor-pointer" : "cursor-not-allowed";
  }
  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
      </div>
    );
  }

  const title = () => {
    if (equipment?.code) {
      return `${equipment?.name} (${equipment.code})`
    }
    return equipment?.name;
  }
  const header = <HeaderModal title={title()} />
  
  const openImageMain = () => {
    if (checkValidDate(equipment?.main)) {
      console.log(equipment)
      setDisplayMultimedia(true);
      setMultimedia({ link: equipment?.main + '', tipo: 1 })
    }
  }
  const openImageCover = ()=>{
    if (checkValidDate(equipment?.cover)) {
      setDisplayMultimedia(true);
      setMultimedia({ link: equipment?.cover + '', tipo: 1 })
    }
  }

  
  return (
    <div>
      <Dialog draggable={false} header={header} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
        <div className='space-y-2 p-2'>
          <div><span className='font-bold'>Nombre Ingles: </span><span className='font-medium'> {equipment?.name_english}</span></div>
          <div><span className='font-bold'>Código: </span><span className='font-medium'> {equipment?.code}</span></div>

          <div className="mb-5">
            <div className="font-bold">Descripción 1</div>
            <div dangerouslySetInnerHTML={{ __html: equipment?.description_1 }} />
          </div>
          <div>
            <div className="font-bold">Descripción 2</div>
            <div dangerouslySetInnerHTML={{ __html: equipment?.description_2 }} />
          </div>

          <hr></hr>
          <div className="space-x-2">
            <Button disabled={!checkValidDate(equipment.main)} label="IMAGEN PRINCIPAL" icon="pi pi-eye" className="p-button-sm text-xs " onClick={openImageMain}/>
            <Button disabled={!checkValidDate(equipment.cover)} label="IMAGEN COVER" icon="pi pi-eye" className="p-button-sm text-xs " onClick={openImageCover}/>
          </div>


        </div>
      </Dialog>
      <ModalMultimedia multimedia={multimedia} visible={displayMultimedia} close={() => setDisplayMultimedia(false)}></ModalMultimedia>

    </div>
  )
}

export default ModalDetailEquipment
