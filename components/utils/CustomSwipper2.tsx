import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/outline";
import { PropsCustomSwipper } from "./CustomSwipper";




export const CustomSwipper2 = ({ items, itemKey, onIndexSwiper, loop = false }: PropsCustomSwipper) => {

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    handleIndexSwiper();
  }, [currentIndex]);

  const changeImage = (move: number) => {
    setCurrentIndex(move);
  }

  const changeImageRight = () => {
    if (currentIndex + 1 > items.length - 1) {
      setCurrentIndex(0);
    }
    else {
      setCurrentIndex(currentIndex + 1);
    }
  }

  const changeImageLeft = () => {
    if (currentIndex - 1 < 0) {
      setCurrentIndex(items.length - 1);
    }
    else {
      setCurrentIndex(currentIndex - 1);
    }
  }

  const handleIndexSwiper = () => {
    if (items.length > currentIndex && onIndexSwiper) {
      onIndexSwiper(currentIndex);
    }
  }


  const PaginationSwipper = () => {
    return (<div className="w-full h-full flex flex-row items-center justify-between">
      <button className="flex items-center justify-start w-10 h-10 bg-yellow-500 rounded-full bg-opacity-60" onClick={changeImageLeft}>
        <ChevronLeftIcon className="w-full h-full text-white" />
      </button>
      <div className=" space-x-4 lg:flex">
        {
          items.map((elem: any, index: number) => {
            if (index == currentIndex) {
              return (
                <button className="w-4 h-4 bg-yellow-500 border-2 border-yellow-500 rounded-full" onClick={() => changeImage(index)}>
                </button>
              );
            }
            return (
              <button className="w-4 h-4 border-2 border-yellow-500 rounded-full bg-yellow-0" onClick={() => changeImage(index)}>
              </button>
            );
          })
        }
      </div>
      <button className="flex items-center justify-center w-10 h-10 bg-yellow-500 rounded-full bg-opacity-60" onClick={changeImageRight}>
        <ChevronRightIcon className="w-full h-full text-white" />
      </button>
    </div>)
  }


  if (items.length > 1) {
    return (<>
      <div className="relative h-full w-full ">
        {
          items.map((elem: any, index: number) => {
            if (index == currentIndex) {
              return (
                <div key={index} className={"h-full w-full transition-all ease-in-out duration-1000 transform translate-x-0 slide"}>
                  <Image src={elem[itemKey]} alt="Logo" layout="fill" objectFit="contain" />
                </div>
              );
            }
            return (
              <div key={index} className="relative inset-x-0 bottom-0 flex w-0 transition-all ease-in-out duration-1000 transform translate-x-full slide">
                <Image src={elem.url} alt="Logo" layout="fill" objectFit="contain" />
              </div>
            );
          })
        }
        <div className="absolute -bottom-5 w-full">
          <PaginationSwipper />
        </div>
      </div>

    </>
    )
  }

  return (<>
    <div className="relative h-full w-full ">
      {items.map((elem, index) => {
        return <div className="w-full h-full">
          <Image src={elem[itemKey]} layout="fill" objectFit="contain" />
        </div>
      })}
    </div>
  </>)



}

export default CustomSwipper2
