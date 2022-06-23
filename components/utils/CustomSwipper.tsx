
import Image from "next/image";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from "swiper";

export interface PropsCustomSwipper {
  items: any[];
  itemKey: string;
  onIndexSwiper?: (index: number) => void;
  loop?: boolean;
}

const CustomSwipper = ({ items, itemKey, onIndexSwiper, loop = false }: PropsCustomSwipper) => {

  const handleIndexSwiper = (dataSwipper: any) => {
    const index = dataSwipper.realIndex;
    if (onIndexSwiper) {
      onIndexSwiper(index);
    }
  }

  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      autoplay={{ delay: 30000 }}
      slidesPerView={1}
      spaceBetween={10}
      loop={loop}
      pagination={{ clickable: true }}
      navigation
      className='h-full relative'
      onRealIndexChange={handleIndexSwiper}
    >
      {
        items.map((elem: any) => {
          return (
            <SwiperSlide>
              <div className="w-full h-full">
                <Image src={elem[itemKey]} layout="fill" objectFit="contain" />
              </div>
            </SwiperSlide>
          )
        })
      }
    </Swiper>
  )
}

export default CustomSwipper
