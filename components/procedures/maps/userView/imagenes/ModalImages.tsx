import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { IconStructure } from "types/UsefullTypes";
import Image from "next/image";
import { MapImage } from "types/map/Map";
import { map } from "leaflet";
import { getMapById } from "api/FetchData/procedures/MapService";
import { useGetCustomSession } from "hooks/useCustomSession";
import { CustomProgressSpineer } from "components/evaluations/admin/utilities/CustomSpinner";
import ModalDetailImage from "./ModalDetailImage";
import { HeaderModal } from "components/elements/modals/ComponentsModal";
import { Tooltip } from 'primereact/tooltip';
interface PropsModalImages {
  visible: boolean;
  close: () => void;
  map: any;
}
const empty: MapImage = {
  id: 0,
  title: "",
  description: "",
  url: ""
}
const ModalImages = ({ visible, close, map }: PropsModalImages) => {

  const [images, setImages] = useState<MapImage[]>([]);
  const [load, setLoad] = useState(false);
  const session = useGetCustomSession();
  const [visibleDetail, setVisibleDetail] = useState<any>();
  const [currentImage, setCurrentImage] = useState<MapImage>(empty);


  const setValues = async () => {
    setLoad(true);
    const mapImages = await getMapById(map?.id, session?.accessToken).finally(() => setLoad(false));
    const imagesData = mapImages.attachments;
    setImages(imagesData);
  }

  useEffect(() => {
    if (visible) {
      setValues();
    }
  }, [visible])

  const closeModal = () => {
    close();
  }
  const openModal = (image: MapImage) => {
    setVisibleDetail(true);
    setCurrentImage(image);
  }

  const mapImages = () => {
    return <div className="flex flex-row flex-wrap justify-center ">

      {
        images.map(icon => {

          if (icon.url) {
            return (
              <div>
                <Tooltip target=".customClassName1" mouseTrack mouseTrackLeft={10} />
                <div key={icon.id} data-pr-tooltip={icon.title} className="customClassName1 w-72 h-72 border border-gray-900  rounded-md m-1.5  cursor-pointer ring-gray-900 hover:ring-2"
                  style={{ cursor: "pointer", justifyContent: "center" }}
                  onClick={() => openModal(icon)}
                >
                  <img src={icon.url} className="custom-img-fill rounded-md" ></img>
                </div>
              </div>
            )
          }
        })
      }
    </div>
  }
  const header = () => {
    return <HeaderModal title={map.title} className="text-xl" />
  }
  return (
    <div>
      <Dialog header={header} footer={<></>} draggable={false} visible={visible} className='w-11/12 md:w-7/12 xl:3/6 m-5' onHide={closeModal}>
        
        {load ? <CustomProgressSpineer  /> : mapImages()}
        
      </Dialog>
      <ModalDetailImage visible={visibleDetail} close={() => setVisibleDetail(false)} resource={currentImage} />

    </div>
  )
}

export default ModalImages
