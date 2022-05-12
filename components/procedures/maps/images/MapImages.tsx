import { Button } from "primereact/button";
import { useEffect, useState } from "react";
import { SplitButton } from 'primereact/splitbutton';
import ModalCreateImage from "./ModalCreateImage";
import ModalDetailImage from "./ModalDetailImage";
import ModalDelete from "components/elements/modals/ModalDelete";
import ModalEditImage from "./ModalEditImage";
import { CustomProgressSpineer } from "components/evaluations/admin/utilities/CustomSpinner";
import { MapImage } from "types/map/Map";
import { textTruncate } from "api/Utils/Text";
const emptyImage = {
  id: 0,
  title: "",
  description: "",
  url: "",
}

interface PropsMapImages {
  create: (data: FormData) => Promise<any>;
  edit: (id: number, data: FormData) => Promise<any>;
  deleteById: (id: number) => Promise<any>;
  images: MapImage[];
  setImages: any;
  setChangeState: (state: boolean) => void;
  map_id: number,
  load: boolean
}

const MapImages = ({ create, edit, deleteById, images, setImages, setChangeState, map_id, load }: PropsMapImages) => {

  const [currentImage, setCurrentImage] = useState<MapImage>(emptyImage);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleAction, setVisibleAction] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);

  const openEdit = (item: MapImage) => {
    setCurrentImage(item);
    setVisibleEdit(true);
  }
  const openDetail = (item: MapImage) => {
    setCurrentImage(item);
    setVisibleAction(true);
  }
  const openDelete = (item: MapImage) => {
    setCurrentImage(item);
    setVisibleDelete(true);
  }
  const addActions = (item: MapImage) => {
    let data = [...images];
    data.push(item);
    setImages(data);
  }

  const editActions = (image: MapImage) => {
    let data = images.map(item => {
      if (item.id == image.id) {
        return { ...image };
      }
      return item;
    });
    setImages(data);
  }

  const deleteActions = (id: number) => {
    let data = images.filter(item => item.id != id);
    setImages(data);
  }

  const handleSave = async (formData: FormData) => {
    const mapImage = await create(formData);
    if (mapImage) {
      setChangeState(true);
      addActions(mapImage);
      setVisibleCreate(false);
    }
  }

  const handleEdit = async (id: number, formData: FormData) => {
    const mapImage = await edit(id, formData);
    if (mapImage) {
      setChangeState(true);
      editActions(mapImage);
      setVisibleEdit(false)
    }
  }
  const handleDelete = async () => {
    const id = currentImage.id;
    const responseOk = await deleteById(id);
    if (responseOk) {
      setChangeState(true);
      deleteActions(id);
      setVisibleDelete(false);
    }
  }



  const titleToString = (title: string) => {
    return textTruncate(title, 30);
  }
  const mapImages = () => {
    return images?.map(imageItem => {

      const items = [
        {
          label: 'Editar',
          icon: 'pi pi-pencil',
          command: () => {
            openEdit(imageItem);
          }
        },
        {
          label: 'Eliminar',
          icon: 'pi pi-trash',
          command: () => {
            openDelete(imageItem);
          }
        }];

      return (<div className='mr-2 mb-2 inline-block'>
        <SplitButton label={titleToString(imageItem?.title)} model={items} className="p-button-sm" onClick={() => openDetail(imageItem)}></SplitButton>
      </div>)
    })
  }

  return <>
    <hr className='mt-1 mb-2'>
    </hr>
    <div className='mb-2'>
      <Button label="IMAGEN ASOCIADA" icon="pi pi-plus" className="p-button-sm p-button-success text-xs " onClick={() => setVisibleCreate(true)} />
    </div>
    <hr className='mb-2'>
    </hr>

    <ModalEditImage
      image={currentImage}
      visible={visibleEdit}
      editData={handleEdit}
      close={() => setVisibleEdit(false)}
    />

    <ModalCreateImage
      visible={visibleCreate}
      close={() => setVisibleCreate(false)}
      saveData={handleSave}
      id_map={map_id}
    />
    <ModalDetailImage
      image={currentImage}
      visible={visibleAction}
      close={() => setVisibleAction(false)} />

    <ModalDelete
      item={currentImage}
      itemLabel={'title'}
      deleteData={handleDelete}
      visible={visibleDelete}
      close={() => setVisibleDelete(false)}
    />
    {load ? <CustomProgressSpineer /> : mapImages()}

  </>

}

export default MapImages;
