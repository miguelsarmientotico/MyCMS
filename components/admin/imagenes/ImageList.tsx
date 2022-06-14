import React, { useRef, useState } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { ImagesEstructure, LevelEstructure } from 'types/UsefullTypes';
import LevelItem from './LevelItem';
import ImageItem from './ImageItem';
import ModalImageLevel from './ModalImageLevel';
import ModalDeleteImageLevel from './ModalDeleteImageLevel';
import ModalCreateImageLevel from './ModalCreateImageLeveL';

interface PropsImageList {
  images: ImagesEstructure[];
  openDetail: (image: ImagesEstructure) => void,
  openDelete: (image: ImagesEstructure) => void;
}

export const ImageList = ({ images, openDetail, openDelete }: PropsImageList) => {
  
  return <>

    {
      images?.map((image) => {
        const items = [
          {
            label: 'Opciones',
            items: [{
              label: 'Abrir',
              icon: 'pi pi-folder-open',
              command: () => {
                openDetail(image)
              }
            }],
          },
          {
            label: 'Eliminar',
            icon: 'pi pi-trash',
            command: () => {
              openDelete(image)
            }
          },

        ]
        return (
          <ImageItem key={image.id} image={image} items={items} openImage={() => {
            openDetail(image);
          }} />
        )
      })
    }
  </>

}

export default LevelItem