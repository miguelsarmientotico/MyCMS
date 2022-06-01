import { ArrowCircleRightIcon, PlusIcon } from "@heroicons/react/outline";
import { createIcons, deleteIconById, getIcons } from "api/FetchData/icons/IconsService";
import CustomSpinner from "components/evaluations/admin/utilities/CustomSpinner";
import { useGetCustomSession } from "hooks/useCustomSession";
import Image from "next/image";
import { Toast } from "primereact/toast";
import { useEffect, useRef, useState } from "react";
import { IconImage } from "types/icons/Icon";
import ItemIcon from "./ItemIcon";
import ModalCreateIcon from "./modals/ModalCreateIcon";
import ModalDeleteIcon from "./modals/ModalDeleteIcon";
import ModalDetailIcon from "./modals/ModalDetailIcon";

interface PropsListIcons {
  iconsData: IconImage[];
}
const ListIcons = ({ iconsData }: PropsListIcons) => {

  let emptyIcon = {
    id: 0,
    name: "",
    url: ""
  };

  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const session = useGetCustomSession();
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleDetail, setVisibleDetail] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);

  const [icons, setIcons] = useState(iconsData);
  const [currentIcon, setCurrentIcon] = useState<IconImage>(emptyIcon);

  const toast = useRef<any>(null);

  useEffect(() => {
    setIcons(iconsData);
  }, [iconsData])

  const getDataAll = async () => {
    const icons = await getIcons(session?.accessToken);
    setIcons(icons);
  }

  const hideCreate = () => {
    setVisibleCreate(false);
  }
  const hideDelete = () => {
    setVisibleDelete(false);
  }
  const hideDetail = () => {
    setVisibleDetail(false);
  }

  const errorResponse = (message: any) => {
    setStateLoading(false);
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };
  const toastOk = () => {
    toast.current.show({ severity: 'success', summary: 'Exito', detail: 'Los cambios se guardaron', life: 2000 });
  }

  const saveData = async (iconsFile: File[]) => {
    setStateLoading(true);
    const responseOk = await createIcons(iconsFile, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk()
      setStateLoading(false);
      setVisibleCreate(false);
    }
  }

  const deleteData = async () => {
    setStateLoading(true);
    const responseOk = await deleteIconById(currentIcon.id, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      await getDataAll().catch(errorResponse);
      toastOk()
      setStateLoading(false);
      setVisibleDelete(false);
    }

  }

  const showCreate = () => {
    setCurrentIcon(emptyIcon);
    setVisibleCreate(true);
  }

  const showDetail = (icon: IconImage) => {
    setCurrentIcon({ ...icon });
    setVisibleDetail(true);
  }
  const showDelete = (icon: IconImage) => {
    setCurrentIcon({ ...icon });
    setVisibleDelete(true);
  }

  const menuItem = (icon: IconImage) => {
    const options = [
      {
        label: 'Opciones',
        items: [
          {
            label: 'Abrir',
            icon: 'pi pi-folder-open',
            command: () => {
              showDetail(icon);
            }
          },
          {
            label: 'Eliminar',
            icon: 'pi pi-trash',
            command: () => {
              showDelete(icon);
            }
          },

        ]
      }
    ]
    return options;
  }

  return (
    <>
      <CustomSpinner state={stateLoading} />
      <div className="">
        <Toast ref={toast} />
        <div className="px-8 ">
          <div className="flex flex-row items-center justify-between flex-none w-full h-24">
            <div className="flex flex-col w-full space-y-5">
              <div className="flex flex-row justify-between w-full ">
                <p className="text-xl font-extrabold font-nunito dark:text-white">
                  Iconos
                </p>
                <div className="flex flex-row items-center flex-none invisible h-8 px-2 lg:visible space-x-6">
                  {
                    //isLevel && <button onClick={openAddLevel} className="flex items-center justify-center h-8 bg-opacity-30 space-x-1">
                    <button
                      className="flex items-center justify-center px-3 bg-gray-700 rounded-lg h-9 space-x-1"
                      onClick={showCreate}
                    >
                      <PlusIcon className="w-4 h-4 text-white" />
                      <p className="text-sm font-medium text-white">
                        Nuevo Icono
                      </p>
                    </button>
                  }
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row flex-wrap w-full pb-8 overflow-y-auto border-t-2">
            <div className="mt-5">
              {icons.map((icon) => {
                const menu = menuItem(icon);
                return <ItemIcon
                  key={icon.id}
                  icon={icon}
                  menuItem={menu}
                  showDetail={showDetail} />
              })}
            </div>
          </div>
        </div>


        <ModalCreateIcon
          visible={visibleCreate}
          saveData={saveData}
          close={hideCreate}
        />


        <ModalDetailIcon
          icon={currentIcon}
          visible={visibleDetail}
          close={hideDetail} />

        <ModalDeleteIcon
          icon={currentIcon}
          deleteIcon={deleteData}
          visible={visibleDelete}
          close={hideDelete}
        />




      </div>
    </>
  );
}

export default ListIcons;
