import { DotsHorizontalIcon } from "@heroicons/react/outline";
import Image from "next/image";
import { Menu } from "primereact/menu";
import { MenuItem } from "primereact/menuitem";
import { useRef } from "react";
import { IconImage } from "types/icons/Icon";

interface PropsItemIcon {
  icon: IconImage;
  menuItem: MenuItem[];
  showDetail: (icon: IconImage) => void
}
const ItemIcon = ({ icon, menuItem, showDetail }: PropsItemIcon) => {
  const menu = useRef<any>(null);

  const handleDoubleClick = () => {
    showDetail(icon);
  }
  return (
    <button className='relative w-48 h-48  border-gray-100 bg-black bg-opacity-80 group rounded-lg mx-2 my-2 dark:border-white cursor-pointer ring-gray-200 hover:ring-2 ring-2 hover:ring-4 focus:ring-4 focus:ring-blue-400 focus:outline-none dark:bg-opacity-5'>
      <div className='relative w-48 h-48' onDoubleClick={handleDoubleClick}>
        <div className='relative w-full h-4/5 p-5 mx-auto my-auto '>
          <div className="relative w-full h-full ">
            <Image
              src={icon.url}
              alt="Folder logo" layout="fill"
              objectFit="contain"
              draggable={false}
            />
          </div>
        </div>
      </div>
      <Menu model={menuItem} popup ref={menu} id={`pop${icon.id}`} />
      <div className='absolute bottom-1  right-2' aria-controls={`pop${icon.id}`} aria-haspopup
        onClick={(event) => { if (menu != null) menu.current.toggle(event) }}>
        <div
          className="text-black group bg-orange-700 p-0.5 rounded-md inline-flex items-center text-base font-medium hover:text-opacity-100 bg-gray-300 rounded-xl opacity-50 hover:opacity-100 focus:outline-none"
        >
          <DotsHorizontalIcon
            className="w-5 h-5 mx-auto my-auto text-gray-500 rounded-xl"
          />
        </div>
      </div>


    </button>




  );
}

export default ItemIcon;
