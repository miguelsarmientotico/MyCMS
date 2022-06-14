import React, { useRef, useState } from 'react'
import Image from 'next/image';
import { Menu } from 'primereact/menu';
import { useRouter } from 'next/router';
import { ImagesEstructure, LevelEstructure } from 'types/UsefullTypes';
import LevelItem from './LevelItem';
import ImageItem from './ImageItem';
import ModalImageLevel from './ModalImageLevel';
import ModalDeleteImageLevel from './ModalDeleteImageLevel';

import { LevelList } from './LevelList';
import { ImageList } from './ImageList';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import ImagenesTitle from './ImagenesTitle';
import { BreadcrumbImagenes } from 'components/elements/breadcrumb/Breadcrumb';
import { TEST_ID } from 'pages/admin/imagenes';
import { Toast } from 'primereact/toast';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { createImage, deleteImageById } from 'api/FetchData/procedures/MapImageService';
import { createImages, deleteImageLevel } from 'api/FetchData/images/ImagesService';
import { getLevelById } from 'api/FetchData/rest/LevelsFetch';
import { useGetCustomSession } from 'hooks/useCustomSession';
import ModalCreateImageLevel from './ModalCreateImageLeveL';

interface PropsImageLevels {
  levelData: LevelEstructure;
  breadcrumb: any;
}
const empty: ImagesEstructure = {
  id: 0,
  url: "",
  format: "",
  level_id: 0,
  status: false,
}
export const ImageLevels = ({ levelData, breadcrumb }: PropsImageLevels) => {
  const router = useRouter();
  const [level, setLevel] = useState(levelData);
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [currentImage, setCurrentImage] = useState<ImagesEstructure>(empty);
  const toast = useRef<any>(null);
  const session = useGetCustomSession();
  const [stateLoading, setStateLoading] = useState<boolean>(false);


  const hideDetail = () => {
    setVisibleDetail(false);
  }
  const hideDelete = () => {
    setVisibleDelete(false);
  }
  const hideCreate = () => {
    setVisibleCreate(false);
  }

  const openDetail = (image: ImagesEstructure) => {
    setCurrentImage(image);
    setVisibleDetail(true);
  }

  const openDelete = (image: ImagesEstructure) => {
    setCurrentImage(image);
    setVisibleDelete(true);
  }
  const openCreate = () => {
    setVisibleCreate(true);
  }

  const getDataAll = async () => {
    const response = await getLevelById(level.id, session?.accessToken);
    const data = response.data.data[0];
    setLevel(data);
  }

  const saveData = async (images: File[]) => {
    setStateLoading(true);
    const responseOk = await createImages(level.id, images, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk()
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }

  const deleteData = async () => {
    setStateLoading(true);
    const responseOk = await deleteImageLevel(currentImage, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk()
      setStateLoading(false);
      setVisibleDelete(false);
    }

  }

  const toastOk = () => {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 2000 });
  }
  const errorResponse = (message: any) => {
    setStateLoading(false);
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };
  return <>
    <Toast ref={toast} />
    <CustomSpinner state={stateLoading} />
    <div className='mx-8 mt-4'>
      <ImagenesTitle title='Imagenes' onClick={openCreate} />
      <div className='my-2 mb-3'>
        {level.id != TEST_ID && <CustomButtonBack />}
        <BreadcrumbImagenes breadcrumb={breadcrumb} />
      </div>

    </div>
    <div className='overflow-y-auto h-full'>
      <div className='flex flex-wrap px-3 mx-3'>
        <ModalImageLevel
          image={currentImage}
          visible={visibleDetail}
          close={hideDetail} />
        <ModalDeleteImageLevel
          image={currentImage}
          visible={visibleDelete}
          close={hideDelete}
          deleteImageLevel={deleteData} />
        <ModalCreateImageLevel 
        visible={visibleCreate}
         close={hideCreate} saveData={saveData} />
        
        <LevelList levels={level.levels} />
        <ImageList images={level.images} openDetail={openDetail} openDelete={openDelete} />
      </div>
    </div>
  </>

}

export default LevelItem