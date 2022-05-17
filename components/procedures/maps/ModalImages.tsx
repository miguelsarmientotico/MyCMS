import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useGetCustomSession } from "hooks/useCustomSession";
import { useRouter } from "next/router";
import MapImages from "./images/MapImages";
import { getMapById } from "api/FetchData/procedures/MapService";
import { CustomProgressSpineer } from "components/evaluations/admin/utilities/CustomSpinner";
import { MapImage } from "types/map/Map";
import { HeaderModal } from "components/elements/modals/ComponentsModal";

interface PropsModalImages {
  map: any;
  visible: boolean;
  close: (state: boolean) => void;
  create: (data: FormData) => Promise<any>;
  edit: (id: number, data: FormData) => Promise<any>;
  deleteById: (id: number) => Promise<any>;
}


const ModalImages = ({ map, visible, close, create, edit, deleteById }: PropsModalImages) => {
  const session = useGetCustomSession();

  const [images, setImages] = useState<MapImage[]>([]);
  const [change, setChange] = useState(false);
  const [load, setLoad] = useState(false);
  const router = useRouter();

  const setValues = async () => {
    setLoad(true);
    const mapImages = await getMapById(map.id, session?.accessToken).finally(() => setLoad(false));
    const imagesData = mapImages.attachments;
    setImages(imagesData);
  }
  const resetValues = () => {
    setImages([]);
    setChange(false);
  }
  useEffect(() => {
    if (visible) {
      setValues();
    } else {
      resetValues();
    }
  }, [visible])

  const closeModal = () => {
    close(change);
  }

  const renderFooter = () => {
    return (
      <div>
        <Button label="Cerrar" icon="pi pi-times" className="p-button-text" onClick={closeModal} />
      </div>
    );
  }
  const header = () => {
    return <HeaderModal title={map.title}/>
  }

  return (
    <Dialog dismissableMask={true} header={header} draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>
      <MapImages
        create={create}
        edit={edit}
        deleteById={deleteById}
        images={images}
        setImages={setImages}
        setChangeState={setChange}
        map_id={map.id}
        load={load}
      />

    </Dialog>
  )
}

export default ModalImages
