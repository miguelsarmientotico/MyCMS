import { Button } from "primereact/button";
import { useEffect, useState } from "react";
import { SplitButton } from 'primereact/splitbutton';
import ModalCreateImage from "./ModalCreateImage";
import ModalDetailImage from "./ModalDetailImage";
import ModalDelete from "components/elements/modals/ModalDelete";
import ModalEditImage from "./ModalEditImage";
import { CustomProgressSpineer } from "components/evaluations/admin/utilities/CustomSpinner";
const emptyImage = {
  id: 0,
  title: "",
  description: "",
  content: "",
}

interface PropsMapImages {
  create: (data: FormData) => Promise<any>;
  edit: (id: number, data: FormData) => Promise<any>;
  deleteById: (id: number) => Promise<any>;
  images: any[];
  setImages: any;
  setChangeState: (state: boolean) => void;
  map_id: number,
  load: boolean
}

const MapImages = ({ create, edit, deleteById, images, setImages, setChangeState, map_id, load }: PropsMapImages) => {

  const [currentImage, setCurrentImage] = useState<any>(emptyImage);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleAction, setVisibleAction] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);

  const openEdit = (item: any) => {
    setCurrentImage(item);
    setVisibleEdit(true);
  }
  const openDetail = (item: any) => {
    setCurrentImage(item);
    setVisibleAction(true);
  }
  const openDelete = (item: any) => {
    setCurrentImage(item);
    setVisibleDelete(true);
  }
  const addActions = (item: any) => {
    let data = [...images];
    data.push(item);
    setImages(data);
  }

  const editActions = (image: any) => {
    let data = images.map((item: any) => {
      if (item.id == image.id) {
        return { ...image };
      }
      return item;
    });
    setImages(data);
  }

  const deleteActions = (id: number) => {
    let data = images.filter((item: any) => item.id != id);
    setImages(data);
  }

  const handleSave = async (formData: FormData) => {
    const action = await create(formData);
    if (action) {
      setChangeState(true);
      addActions(action);
      setVisibleCreate(false);
    }
  }

  const handleEdit = async (id: number, formData: FormData) => {
    const action = await edit(id, formData);
    console.log("ACTION", action);
    if (action) {
      setChangeState(true);
      editActions(action);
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

  const mapImages = () => {
    return images?.map((imageItem: any) => {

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
        <SplitButton label={imageItem?.title} model={items} className="p-button-sm" onClick={() => openDetail(imageItem)}></SplitButton>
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
    {load ? <CustomProgressSpineer /> : mapImages() }
    
  </>

}

export default MapImages;
