import React, { useRef, useState } from 'react'
import { ImagesEstructure, } from 'types/UsefullTypes';
import LevelItem from './LevelItem';
import ImageItem from './ImageItem';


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