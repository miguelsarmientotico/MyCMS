import { HeaderModal } from "components/elements/modals/ComponentsModal";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { MapImage } from "types/map/Map";

interface PropsModalDetailImage {
  visible: boolean;
  close: () => void;
  image: MapImage;
}
const ModalDetailImage = ({ image, visible, close }: PropsModalDetailImage) => {

  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
      </div>
    );
  }

  const header = () => {
    return <HeaderModal title={image.title} />
  }
  const footer = () => {
    return <div className="text-sm text-center text-gray-800">{image.description}</div>
  }
  return <Dialog dismissableMask={true} footer={footer} draggable={false} header={header} visible={visible} className='w-11/12 md:w-7/12' onHide={close}>
    <div className='space-y-3'>
      <div className='flex items-center justify-center align-center' style={{ minHeight: "24rem" }}>
        <div className="flex items-center justify-center align-center ">
          <img src={image.url} style={{ maxHeight: "65vh", border: "solid 1px black" }} />
        </div>
      </div>
    </div>
  </Dialog>

}

export default ModalDetailImage
