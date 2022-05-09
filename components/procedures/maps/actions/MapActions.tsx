import { Button } from "primereact/button";
import { useEffect, useState } from "react";
import { SplitButton } from 'primereact/splitbutton';
import ModalEditMapAction from "./ModalEditMapAction";
import ModalCreateMapAction from "./ModalCreateMapAction";
import ModalDetailMapAction from "./ModalDetailMapAction";
import ModalDelete from "components/elements/modals/ModalDelete";

interface PropsMapActions {
  create: (data: FormData) => Promise<any>;
  edit: (id: number, data: FormData) => Promise<any>;
  deleteById: (id: number) => Promise<any>;
  actions: any;
  setActions: any;
}
const MapActions = ({ create, edit, deleteById, actions, setActions}: PropsMapActions) => {

  const empty = {
    id: 0,
    title: "",
    description: "",
    content: "",
  }

  const [action, setAction] = useState<any>(empty);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleAction, setVisibleAction] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);

  const openEdit = (action: any) => {
    setAction(action);
    setVisibleEdit(true);
  }
  const openDetail = (action: any) => {
    setAction(action);
    setVisibleAction(true);
  }
  const openDelete = (action: any) => {
    setAction(action);
    setVisibleDelete(true);
  }
  const addActions = (action: any) => {
    let data = [...actions];
    data.push(action);
    setActions(data);
  }

  const editActions = (action: any) => {
    let data = actions.map((item: any) => {
      if (item.id == action.id) {
        return { ...action };
      }
      return item;
    });
    setActions(data);
  }

  const deleteActions = (id: number) => {
    let data = actions.filter((item: any) => item.id != id);
    setActions(data);
  }

  const handleSave = async (formData: FormData) => {
    const action = await create(formData);
    if (action) {
      addActions(action);
      setVisibleCreate(false);
    }
  }

  const handleEdit = async (id: number, formData: FormData) => {
    const action = await edit(id, formData);
    console.log("ACTION", action);
    if (action) {
      editActions(action);
      setVisibleEdit(false)
    }
  }
  const handleDelete = async () => {
    const id = action.id;
    const responseOk = await deleteById(id);
    if (responseOk) {
      deleteActions(id);
      setVisibleDelete(false);
    }
  }


  return <>
    <hr className='mt-5 mb-2'>
    </hr>

    <div className='mb-2'>

      <Button label="IMAGEN ASOCIADA" icon="pi pi-plus" className="p-button-sm p-button-success text-xs " onClick={() => setVisibleCreate(true)} />

    </div>
    <hr className='mb-2'>
    </hr>

    <ModalEditMapAction
      action={action}
      visible={visibleEdit}
      editData={handleEdit}
      close={() => setVisibleEdit(false)}
    />

    <ModalCreateMapAction
      visible={visibleCreate}
      close={() => setVisibleCreate(false)}
      saveData={handleSave}
    />
    <ModalDetailMapAction
      action={action}
      visible={visibleAction}
      close={() => setVisibleAction(false)} />

    <ModalDelete
      item={action}
      itemLabel={'title'}
      deleteData={handleDelete}
      visible={visibleDelete}
      close={() => setVisibleDelete(false)}
    />

    {actions?.map((action: any) => {


      const items = [
        {
          label: 'Editar',
          icon: 'pi pi-pencil',
          command: () => {
            openEdit(action);
          }
        },
        {
          label: 'Eliminar',
          icon: 'pi pi-trash',
          command: () => {
            openDelete(action);
          }
        }];
      return (<div className='mr-2 mb-2 inline-block'>
        <SplitButton label={action?.title} model={items} className="p-button-sm" onClick={() => openDetail(action)}></SplitButton>
      </div>)
    })}
  </>

}

export default MapActions;
