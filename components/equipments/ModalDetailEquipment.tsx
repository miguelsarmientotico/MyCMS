import Image from "next/image";
import { Accordion, AccordionTab } from "primereact/accordion";
import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useState } from "react";
import ReactPlayer from "react-player";



const ModalMultimedia = ({ multimedia, visible, close }: any) => {

  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
      </div>
    );
  }

  return <Dialog dismissableMask={true} draggable={false} header="Recurso Multimedia" visible={visible} className='w-11/12 md:w-7/12 h-4/6 m-5' onHide={close}>
    <div className='space-y-3 bg-gray-100'>
      <div className='flex items-center justify-center'>
        {
          multimedia.tipo == 0 ?
            <div className='relative w-96 h-96'>
              <ReactPlayer url={multimedia.link} controls={true} width="100%" height="100%"></ReactPlayer>
            </div>
            :
            <div className='relative w-96 h-96'><Image src={multimedia.link} loader={() => multimedia.link} layout='fill'></Image></div>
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


const ModalDetailEquipment = ({ equipment, visible, close }: any) => {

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

  return (
    <div>
      <Dialog dismissableMask={true} draggable={false} header="Equipo Interactivo" visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
        <div className='space-y-3 p-5'>
          <div><span className='font-bold'>Equipo Seleccionado: </span><span className='font-medium'> {equipment?.name}</span></div>
          <div><span className='font-bold'>Nombre Ingles </span><span className='font-medium'> {equipment?.name_english}</span></div>
          <div><span className='font-bold'>Codigo </span><span className='font-medium'> {equipment?.code}</span></div>
          <div>
            <span className='font-bold'>URL Interactivo </span>
            <span className='font-medium'> {checkValidDate(equipment?.url_iteractivo) ? equipment?.url_iteractivo : "No tiene una URL agregada"}</span>
            {checkValidDate(equipment?.url_iteractivo) && <a href={equipment?.url_iteractivo} target="_blank"><i className='pi pi-external-link hover:shadow-md' /></a>}
          </div>
          <div>
            <Accordion multiple>
              {
                equipment?.description_1 &&
                <AccordionTab header={<div className='text-black'>Descripción 1</div>}>
                  <div dangerouslySetInnerHTML={{ __html: equipment?.description_1 }} />
                </AccordionTab>
              }
              {
                equipment?.description_2 &&
                <AccordionTab header={<div className='text-black'>Descripción 2</div>}>
                  <div dangerouslySetInnerHTML={{ __html: equipment?.description_2 + "" }} />
                </AccordionTab>
              }
            </Accordion>
          </div>

          <div className={`flex items-center ${classInactive(checkValidDate(equipment?.main))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(equipment?.main)) {
                  console.log(equipment)
                  setDisplayMultimedia(true);
                  setMultimedia({ link: equipment?.main + '', tipo: 1 })
                }
              }}>Imagen Principal<i className='pi pi-eye text-white rounded-sm p-2' />
            </div>
          </div>
          <div className={`flex items-center ${classInactive(checkValidDate(equipment?.cover))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(equipment?.cover)) {
                  setDisplayMultimedia(true);
                  setMultimedia({ link: equipment?.cover + '', tipo: 1 })
                }
              }}>Imagen Cover<i className='pi pi-eye text-white rounded-sm p-2' />
            </div>
          </div>
          <div className={`flex items-center ${classInactive(checkValidDate(equipment?.gift))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(equipment?.gift)) {
                  setDisplayMultimedia(true);
                  setMultimedia({ link: equipment?.gift + '', tipo: 1 })
                }
              }}>Imagen Gif<i className='pi pi-eye text-white rounded-sm p-2' /></div>
          </div>
          <div className={`flex items-center ${classInactive(checkValidDate(equipment?.video_imagen))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(equipment?.video_imagen)) {
                  setDisplayMultimedia(true);
                  setMultimedia({ link: equipment?.video_imagen + '', tipo: 1 })
                }
              }}
            >Video Imagen<i className='pi pi-eye text-white rounded-sm p-2' /></div>
          </div>
          <div className={`flex items-center ${classInactive(checkValidDate(equipment?.video))}`}>
            <div className='bg-green-500 text-white p-1 rounded'
              onClick={() => {
                if (checkValidDate(equipment?.video)) {
                  setDisplayMultimedia(true);
                  setMultimedia({ link: equipment?.video + '', tipo: 0 })
                }
              }}>Video<i className='pi pi-eye text-white rounded-sm p-2' /></div>
          </div>
          

        </div>
      </Dialog>
      <ModalMultimedia multimedia={multimedia} visible={displayMultimedia} close={() => setDisplayMultimedia(false)}></ModalMultimedia>

    </div>
  )
}

export default ModalDetailEquipment
