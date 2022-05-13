import Image from 'next/image';
import { ChevronDownIcon, HomeIcon, MenuIcon } from '@heroicons/react/solid';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/router';
import AdminTopBanner from './AdminTopBanner';
import { Menu } from '@headlessui/react';
import { LevelEstructure } from 'types/UsefullTypes';
import { getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { Dialog } from 'primereact/dialog';
import ReadQR from 'components/elements/cameras/ReadQR';
//NIVEL GENERAL
interface PropTopBanner {
  dataLevelsMain?: any;
}
export const TopBanner = ({ dataLevelsMain = null }: PropTopBanner) => {
  const session = useGetCustomSession();
  const Router = useRouter();
  const [levels, setLevels] = useState<any>(dataLevelsMain);
  const [activeQR, setActiveQR] = useState<boolean>(false);

  const reqData = async (token: any) => {
    try {
      const res = await getMainLevelData(token);
      const levelData = await res.data;
      console.log(levelData);

      setLevels(levelData.data[0])
    } catch (err) {
      console.log(err);
    }
  }
  let isView = Router.pathname == "/especifico" || Router.pathname == "/general";
  useEffect(() => {
    if (session) {
      reqData(session.accessToken);
    }
  }, [session]);
  return (
    <div>
      <Dialog
        header="QR"
        visible={activeQR}
        style={{ width: '50vw' }}
        onHide={() => setActiveQR(false)}
      >
        <ReadQR />
      </Dialog>

      <AdminTopBanner />
      <div className={`flex items-center justify-between h-20 shadow-2xl bg-white ${isView ? "bg-opacity-70" : ""}`}>
        <div className='flex justify-end w-auto'>
          <div className='flex items-center lg:ml-8 lg:mx-3 mx-1 ml-3'>
            <img src="/banner/left-arrow.png" className="h-8 w-auto mx-2 cursor-pointer" onClick={() => { Router.back() }} />
          </div>
        </div>
        <div className="relative h-10  w-36 lg:my-2 lg:h-12 lg:w-44 mx-2">
          <Image src="/img/logo3.png" alt="Logo" layout="fill" objectFit="contain" />
        </div>
        <div className={`hidden items-center h-full w-full py-2 mr-10 font-semibold tracking-tighter lg:flex cursor-pointer ${isView ? "text-black" : "text-blue-900"} ${Router.pathname == "/main" ? "justify-end" : "justify-start"}`}>
          {
            levels?.levels.map((level: LevelEstructure, index: number) => {
              return (
                <Link
                  key={index}
                  href={{
                    pathname: '/especifico',
                    query: { id: level.id }
                  }}
                >
                  <a className="flex items-center justify-start h-full px-6 hover:bg-colorbottom1 hover:bg-opacity-10">
                    <p className="text-sm font-normal">{level.name}</p>
                  </a>
                </Link>
              )
            })
          }
          {
            /*
          <button 
            className="px-3 py-2 ml-3 text-blue-600 bg-gray-100 border-2 border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white hover:border-blue-900 "
            onClick={()=>setActiveQR(true)}
          >
            Codigo QR
          </button>
          */
          }
        </div>
        <div className='relative pr-1 lg:pr-8 lg:hidden'>
          <Menu as="div" className="relative inline-block text-left">
            <div className="mr-2">
              <Menu.Button className="inline-flex justify-center w-full px-1 py-1 text-sm font-medium lg:px-4 lg:py-2 rounded-md hover:bg-opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75">
                <MenuIcon className='w-8 h-8' />
              </Menu.Button>
            </div>
            <Menu.Items className="absolute right-0 w-56 mt-2 bg-white shadow-lg origin-top-right divide-y divide-gray-100 rounded-md ring-1 ring-black ring-opacity-5 focus:outline-none">
              <div className="px-1 py-1">
                {
                  levels?.levels.map((level: LevelEstructure, index: number) => {
                    return (
                      <Menu.Item>
                        <Link
                          key={index}

                          href={{
                            pathname: '/especifico',
                            query: { id: level.id }
                          }}
                        >
                          <a className="flex items-center w-full px-2 py-2 text-sm cursor-pointer hover:bg-gray-200 group rounded-md">
                            {level.name}
                          </a>
                        </Link>
                      </Menu.Item>
                    )
                  })
                }
              </div>
            </Menu.Items>
          </Menu>
        </div>
        {
          Router.pathname == "/main" ? null :
            <div className="flex items-center justify-start h-full uppercase space-x-6">
              <Link href="/main">
                <button className="block h-full px-2 font-semibold bg-none hover:bg-gray-500 hover:bg-opacity-25">
                  <div className="flex flex-col items-center justify-center">
                    <HomeIcon className="w-8 h-8 text-gray-600" />
                    <p className="hidden text-xs text-gray-600 uppercase lg:flex">
                      Menu Principal
                    </p>
                  </div>
                </button>
              </Link>
            </div>
        }
      </div>
    </div>
  )
}
export default TopBanner;
