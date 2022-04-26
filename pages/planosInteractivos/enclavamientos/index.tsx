import React, { useEffect, useState } from 'react'
import PageWithLayoutType from '../../../types/pageWithLayout';
import MainLayout from '../../../layouts/mainLayout';
import dynamic from 'next/dynamic'
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { getBreadCrum } from 'api/FetchData/rest/FilesFetch';
import { getNavigationData } from 'api/FetchData/rest/LevelsFetch';
import { FilesChild, Navigation } from 'types/NavigationTypes';
import Image from 'next/image';
import { Menubar } from 'primereact/menubar';
import { ALARMA, LAZO } from 'types/ConstantesShape';

type MenuItemsNavbar = {
  label: string,
  icon?: string,
  items?: MenuItemsNavbar[],
  command?: Function
}
type SeparatorMenu = { separator: boolean }

const DynamicComponentWithNoSSR = dynamic(
  () => import('components/procedures/maps/userView/enclavamiento/CanvasMap'),
  { ssr: false }
)

const Enclavamientos: React.FunctionComponent = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [navigation, setNavigation] = useState<Navigation[]>();


  useEffect(() => {
    if (status == "authenticated" && router.query.file) {
      requestHeaderData();
    }
  }, [router, status])

  const requestHeaderData = async () => {
    const request = await getNavigationData(session?.accessToken);
    const response = await request.data
    const payload: Navigation = response[0];
    setNavigation(payload.children);

  }

  const generateMenu = () => {
    let menu = navigation?.map((nav: Navigation) => {
      let submenu = nav?.children?.map((subnav: Navigation) => {
        let folders = subnav?.files_childs?.map((file: FilesChild) => {
          if (file.documentType == 11) {
            let pids: MenuItemsNavbar[] = [
              {
                label: "Alarmas",
                command: () => {
                  router.push({ pathname: "/planosInteractivos/alarmas", query: { file: file.id, type: ALARMA  } })
                }
              },
              {
                label: "Enclavamientos",
                command:()=>{
                  router.push({ pathname: "/planosInteractivos/enclavamientos", query: { file: file.id } })
                }
              },
              {
                label: "Lazos de Control",
                command: () => {
                  router.push({ pathname: "/planosInteractivos/lazosControl", query: { file: file.id, type: LAZO } })
                }
              }
            ]
            return pids;
          }
        })
        let subareas: MenuItemsNavbar = {
          label: subnav.name,
          items: folders.find(element => element)
        }
        return subareas;
      })
      let gerencia: MenuItemsNavbar = {
        label: nav.name,
        items: submenu
      }
      return gerencia;
    })
    return menu ? menu : [];
  }

  const items: any[] = generateMenu();




  return (
    <div>
      <div className='relative bg-gradient-to-r from-navbar-pantone-325 via-navbar-pantone-3145 to-gray-300' style={{ height: '80px', zIndex: 2000 }}>
        <div className='flex justify-start items-center h-full'>
          <img src='/banner/left-arrow.png' className='h-8 w-auto mx-2 cursor-pointer' onClick={() => { router.back() }} />
          <div className='relative w-52 h-14 mx-5'>
            <Image src={'/img/logo2.png'} layout='fill' />
          </div>
          <Menubar model={items} className={'menubarpids-pdf '} />
        </div>

      </div>
      <DynamicComponentWithNoSSR />
    </div>
  )
}
(Enclavamientos as PageWithLayoutType).layout = MainLayout;
export default Enclavamientos