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
  return <Dialog dismissableMask={true} footer={footer} draggable={false} header={header} visible={visible} className='w-11/12 md:w-7/12' onHide={close}>
    <div className='space-y-3'>
      <div className='flex items-center justify-center align-cente' style={{ minHeight: "24rem" }}>
        <div className="flex items-center justify-center align-center ">
          <img src={resource.url} style={{ maxHeight: "65vh", border: "solid 1px black" }} />
        </div>
      </div>
    </div>
  </Dialog>
}

export default ModalDetailImage
