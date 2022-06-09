import { MenuItem } from 'primereact/menuitem';
import { getNavbarPIDS} from 'api/FetchData/breadcrumb/NavbarPIDS'
import { getBreadCrum } from 'api/FetchData/levelfile/LevelFilesService'
import { getNavigationData } from 'api/FetchData/rest/LevelsFetch'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { Menubar } from 'primereact/menubar'
import React, { Children, useEffect, useState } from 'react'
import { FilesChild, Navigation } from 'types/NavigationTypes'
import { transformMenuPids } from 'api/Utils/MenuPIDS';


type MenuItemsNavbar = {
  id?: any,
  label: string,
  icon?: string,
  items: MenuItemsNavbar[] | null,
  command?: Function,
  style?: any,
  className?: any
}
const MenuBar = ({ children }: { children: React.ReactNode }) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [parentObj, setParentObj] = useState<any>();
  const [menu, setMenu] = useState<MenuItem[]>([]);
  let type = 0;
  let fID = 0;

  useEffect(() => {
    if (status == "authenticated" && router.query.file && router.query.type) {
      type = parseInt(router.query.type + "");
      fID = parseInt(router.query.file + "");
      requestHeaderData();
    }
  }, [router, status])

  const requestHeaderData = async () => {
    const request = await getNavigationData(session?.accessToken);
    const response = await request.data
    const navigation: Navigation = response[0].children;

    const reqBread = await getBreadCrum(router.query.file, 2, session?.accessToken);
    const breadcrum = await reqBread.data;
    generateMenu(navigation, breadcrum.data);
    setParentObj(breadcrum.data[breadcrum.data.length - 1])

    let navbar = await getNavbarPIDS(session?.accessToken);
    let menuNavbar = transformMenuPids(navbar, fID, type);
    setMenu(menuNavbar);
  }

  const setActiveClass = (menu: any[], breadcrum: any) => {
    let typePlane = router.query.type;
    let idFile = router.query.file;

    for (let i = 0; i < menu?.length; i++) {
      if (menu[i].id == breadcrum[1].id) {
        menu[i].style = { 'background': '#f4f4f5' }
      }
      menu[i].className = "firstLevelMenu"
      for (let j = 0; j < menu[i].items?.length; j++) {
        if (menu[i].items[j].id == breadcrum[2].id) {
          menu[i].items[j].style = { 'background': '#f4f4f5' }
        }
      }
    }

  }


  const generateMenu = (navigation: any, breadcrum: any) => {
    let menu = navigation?.map((nav: Navigation) => {
      let submenu = nav?.children?.map((subnav: Navigation) => {
        let folders = subnav?.files_childs?.map((file: FilesChild) => {
          if (file.documentType == 11) {
            let pids: MenuItemsNavbar[] = [
              {
                label: "Alarmas",
                command: () => {
                  router.push({ pathname: "/planosInteractivos/alarmas", query: { file: file.id, type: 1 } })
                },
                items: null,
                style: (type == 1 && file.id == fID) ? { 'background': '#f4f4f5' } : null
              },
              {
                label: "Enclavamientos",
                command: () => {
                  router.push({ pathname: "/planosInteractivos/enclavamientos", query: { file: file.id, type: 2 } })
                },
                items: null,
                style: (type == 2 && file.id == fID) ? { 'background': '#f4f4f5' } : null
              },
              {
                label: "Lazos de Control",
                command: () => {
                  router.push({ pathname: "/planosInteractivos/lazosControl", query: { file: file.id, type: 3 } })
                },
                items: null,
                style: (type == 3 && file.id == fID) ? { 'background': '#f4f4f5' } : null
              }
            ]
            return pids;
          }
        })
        let it = folders.find(element => element)
        let subareas: MenuItemsNavbar = {
          id: subnav.id,
          label: subnav.name,
          items: it ? it : []
        }
        return subareas;
      })
      let gerencia: MenuItemsNavbar = {
        id: nav.id,
        label: nav.name,
        items: submenu
      }
      return gerencia;
    })
    let menuReturn = setActiveClass(menu ? menu : [], breadcrum);
    setItems(menu);
  }
  const start =
    <div className='flex justify-start items-center h-full -ml-4'>
      <div className='flex justify-start items-center h-full'>
        <img src='/banner/left-arrow.png' className='h-8 w-auto mx-2 cursor-pointer' onClick={() => { router.back() }} />
        <div className='relative w-56 h-14 mx-5 cursor-pointer' onClick={() => { router.push({ pathname: "/general", query: { id: parentObj.id } }) }}>
          <Image src={'/img/logo2.png'} layout='fill' />
        </div>
      </div>

    </div>


  return (

    <div>
      {console.log(items)}
      <div className='relative gradient-for-customNav' style={{ height: '80px', zIndex: 1102 }}>  {/**Z Index es importante, relacion con modales de imanges*/}
        <div className='flex justify-start items-center h-full'>
          <Menubar model={items} className={'menubarpids-pdf '} start={start} />
        </div>
      </div>
      {children}
    </div>
  )
}

export default MenuBar