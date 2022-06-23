import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import Image from "next/image";
import { MapImage } from "types/map/Map";
import { getMapById } from "api/FetchData/procedures/MapService";
import { useGetCustomSession } from "hooks/useCustomSession";
import { CustomProgressSpineer } from "components/evaluations/admin/utilities/CustomSpinner";
import { HeaderModal } from "components/elements/modals/ComponentsModal";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from "swiper";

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
  const [currentImage, setCurrentImage] = useState<MapImage>(empty);


  const setValues = async () => {
    setImages([]);
    setCurrentImage(empty);

    setLoad(true);
    const mapImages = await getMapById(map?.id, session?.accessToken).finally(() => setLoad(false));
    const imagesData = mapImages.attachments.concat([{ url: mapImages.attachments[0].url, title: "Referencia 2", description: "Descripción 2" }]);
    //const imagesData = mapImages.attachments;
    setImages(imagesData);
    if (imagesData.length > 0) {
      setCurrentImage(imagesData[0]);
    }
  }

  useEffect(() => {
    if (visible) {
      setValues();
    }
  }, [visible])

  const closeModal = () => {
    close();
  }

  const onIndexSwipper = (dataSwipper: any) => {
    const index = dataSwipper.realIndex;
    setCurrentImage(images[index]);
  }

  const mapImages = () => {
    if (true) {
      return (<Swiper
        modules={[Navigation, Pagination, Autoplay]}
        autoplay={{ delay: 30000 }}
        slidesPerView={1}
        spaceBetween={10}
        loop={false}
        pagination={{ clickable: true }}
        navigation
        className='h-full relative'
        onRealIndexChange={onIndexSwipper}
      >
        {
          images.map((elem: any, index: any) => {
            return (
              <SwiperSlide>
                <div className="w-full h-full">
                  <Image src={elem.url} layout="fill" objectFit="contain" />
                </div>
              </SwiperSlide>
            )
          })
        }
      </Swiper>)
    }


  }

  const CustomProgressSpineerFull = () => {
    return <>
      <div className='flex items-center justify-center align-center h-full ' >
        <CustomProgressSpineer />
      </div>
    </>
  }
  const header = () => {
    const title = currentImage.title ? currentImage.title : map.title;
    return <HeaderModal title={title} className="text-xl" />
  }

  const footer = () => {
    return <div className="text-sm text-center text-gray-800">{currentImage.description}</div>
  }
  return (
    <div>
      <Dialog header={header} footer={footer} maximizable={true} dismissableMask={true} draggable={false} visible={visible} style={{ width: '80vw', height: "100vh" }} onHide={closeModal}>
        {load ? <CustomProgressSpineerFull /> : mapImages()}
      </Dialog>


    </div>
  )
}

export default ModalImages
