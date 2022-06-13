import React, { useRef } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { ImagesEstructure, LevelEstructure } from 'types/UsefullTypes';
import LevelItem from './LevelItem';
import ImageItem from './ImageItem';

interface PropsImageList {
  images: ImagesEstructure[];

}
export const ImageList = ({ images }: PropsImageList) => {
  const router = useRouter();

  const redirect = (level: ImagesEstructure) => {
    router.push({
      pathname: '/admin/imagenes',
      query: { id: level.id }
    });
  }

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
                redirect(image);
              }
            }],
          }
        ]
        return (
          <ImageItem key={image.id} image={image} items={items} redirect={()=>{
            redirect(image);
          }}/>
        )
      })
    }
  </>

}

export default LevelItem