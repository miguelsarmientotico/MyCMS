import { HeaderModal } from "components/elements/modals/ComponentsModal";
import Image from "next/image";
import { Accordion, AccordionTab } from "primereact/accordion";
import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useState } from "react";
import ReactPlayer from "react-player";

interface PropsModalDetailImage {
  visible: boolean;
  close: () => void;
  resource: {
    title: string;
    description?: string;
    url: string;
  }
}

const ModalDetailImage = ({ resource, visible, close }: PropsModalDetailImage) => {



  const header = () => {
    return <HeaderModal title={resource.title} />
  }
  const footer = () => {
    return <div className="text-sm text-center text-gray-800">{resource.description}</div>
  }
  return <Dialog maximizable={true}  dismissableMask={true} footer={footer} draggable={false} header={header} visible={visible} style={{ width: '80vw', height: "100vh" }}  onHide={close}>
    <div className='relative w-full h-full'>
      <Image src={resource?.url} layout="fill" objectFit="contain" />
    </div >

  </Dialog>
}

export default ModalDetailImage
