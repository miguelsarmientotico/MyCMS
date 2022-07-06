import { useState } from "react";
import Image from "next/image";
import ModalSelectionIcon from "../modals/ModalSelectionIcon";
import { IconStructure } from "types/UsefullTypes";


interface PropsButtonSelectionIcon {
  icons: IconStructure[],
  urlIcon: any,
  setUrlIcon: any
}

const ButtonSelectionIcon = ({ icons, urlIcon, setUrlIcon }: PropsButtonSelectionIcon) => {
  const [displayIconsUpdate, setdisplayIconsUpdate] = useState(false);

  return (
    <div>
      <button className='p-1 my-2 border-2 border-green-600 text-gray-900 rounded-md' onClick={() => { setdisplayIconsUpdate(true) }}>
        Cambiar Icono
      </button>
      <div className='relative h-32 w-32 bg-gray-800'>
        <Image src={urlIcon || urlIcon == "" ? urlIcon : '/file/imagen.svg'} layout='fill' />
      </div>

      <ModalSelectionIcon
        visible={displayIconsUpdate}
        close={() => setdisplayIconsUpdate(false)}
        icons={icons}
        urlIcon={urlIcon}
        setUrlIcon={setUrlIcon}
      />
    </div>
  )
}

export default ButtonSelectionIcon
