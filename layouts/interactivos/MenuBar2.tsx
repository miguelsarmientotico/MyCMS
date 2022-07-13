import { MenuItem } from 'primereact/menuitem';
import { getNavbarPIDS } from 'api/FetchData/breadcrumb/NavbarPIDS'
import { getBreadCrum } from 'api/FetchData/levelfile/LevelFilesService'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { Menubar } from 'primereact/menubar'
import React, { useEffect, useState } from 'react'
import { transformMenuPids } from 'api/Utils/MenuPIDS';
import Head from 'next/head';


const MenuBar = ({ children }: { children: React.ReactNode }) => {
  const { data: session, status } = useSession();
  const router = useRouter();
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

    const getBread = getBreadCrum(router.query.file, 2, session?.accessToken);
    const getNavbar = getNavbarPIDS(session?.accessToken);

    const [reqBread, navbar] = await Promise.all([getBread, getNavbar]);
    const breadcrum = reqBread.data;
    let menuNavbar = transformMenuPids(navbar, fID, type);

    setParentObj(breadcrum.data[breadcrum.data.length - 1])
    setMenu(menuNavbar);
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
      <Head>
        <title>Manual Interactivo</title>
        <meta name="Manual Interactivo" content="Infraestructura Complementaria" />
        <link rel="icon" href="/img/logoSolo.png" />
      </Head>
      <div className='relative gradient-for-customNav' style={{ height: '80px', zIndex: 1102 }}>  {/**Z Index es importante, relacion con modales de imanges*/}
        <div className='flex justify-start items-center h-full'>
          <Menubar model={menu} className={'menubarpids-pdf '} start={start} />
        </div>
      </div>
      {children}
    </div>
  )
}

export default MenuBar