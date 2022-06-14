import React from 'react';
import Image from 'next/image';

import { Dialog } from 'primereact/dialog';
import { ImagesEstructure } from 'types/UsefullTypes';

interface PropsImageLevel {
  image: ImagesEstructure;
  visible: boolean;
  close: () => void;
}

const ModalImageLevel = ({ image, visible, close }: PropsImageLevel) => {
  return (
    <>
      <Dialog
        draggable={false}
        header={"Imagen"}
        visible={visible}
        onHide={close}
        breakpoints={{ '960px': '75vw' }}
        style={{
          width: '70vw',
          height: '50vw'
        }}
      >
        <div className="relative w-full h-full">
          <div className="absolute w-full h-full">
            {image.url && <Image
              alt="Mountains"
              src={image.url}
              layout="fill"
              objectFit="contain"
            />}
          </div>
        </div>
      </Dialog>
    </>
  );
}
export default ModalImageLevel;
