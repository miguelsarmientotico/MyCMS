import Image from 'next/image';
import { ChevronDownIcon, HomeIcon, MenuIcon } from '@heroicons/react/solid';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSession } from "next-auth/client"
import AdminTopBanner from './AdminTopBanner';
import {Menu} from '@headlessui/react';
//NIVEL GENERAL
const level = "6";

function MyLink(props:any) {
  let { href, children, ...rest } = props
  return (
    <Link href={href}>
      <a {...rest}>{children}</a>
    </Link>
  )
}
export const TopBanner = () => {
  const [session, loading] = useSession();
  const Router = useRouter();
  console.log(Router.route)
  const [levels, setLevels] = useState<any>();
  const reqData = async (token: any) => {
    const res = await axios.get(process.env.apiURL + "/levelEspecific/" + level, {
      headers: {
        'Authorization': "Bearer " + token
      }
    });
    const levelData = await res.data;
    console.log(levelData);
    try {
      setLevels(levelData.data[0].levels)
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    if (session) {
      reqData(session.accessToken);
    }
  }, [level, session, loading]);
  return (
    Router.route == "/document" || Router.route == "/video" ? (
      <div className="flex flex-col min-w-full ">
        <AdminTopBanner/>
        <div className="relative flex items-center justify-between h-20 h-auto px-4 py-2 bg-white shadow-2xl bg-opacity-70 ">
          <div className="relative h-12 w-60">
            <Image src="/img/logo3.png" alt="Logo" layout="fill" objectFit="contain" />
          </div>
          <div className="flex items-center justify-between hidden w-full h-full mx-3 my-2 ml-8 lg:flex ">
            <div className="flex items-center justify-end h-full mr-20 font-semibold tracking-tighter text-black">
              {
                levels && levels.map((elem: any) => {
                  return (
                    <Link href={{
                      pathname: '/especifico',
                      query: { id: elem.id }
                    }}>
                      <button className="block h-full px-6 py-4 bg-none hover:bg-gray-500 hover:bg-opacity-25">
                        <div className="flex items-center justify-start">
                          <p className="text-sm">
                            {elem.name}
                          </p>
                          <ChevronDownIcon className="w-5 " />
                        </div>
                      </button>
                    </Link>
                  )
                })
              }
            </div>
          </div>
          <div className="flex items-center justify-end h-full font-normal tracking-tighter text-black ">
            <div className='relative pr-1 lg:hidden lg:pr-8'>
              <Menu as="div" className="relative inline-block text-left">
                <div className="mr-2">
                  <Menu.Button className="inline-flex justify-center w-full px-1 py-1 text-sm font-medium lg:px-4 lg:py-2 rounded-md hover:bg-opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75">
                    <MenuIcon className='w-8 h-8'/>
                  </Menu.Button>
                </div>
                <Menu.Items className="absolute right-0 w-56 mt-2 bg-white shadow-lg z-90 origin-top-right divide-y divide-gray-100 rounded-md ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="px-1 py-1">
                    {
                      levels && levels.map((elem: any, index:number) => {
                        return (
                          <Menu.Item>
                            <MyLink 
                              key={index}
                              className="flex items-center w-full px-2 py-2 text-sm hover:bg-gray-200 group rounded-md" 
                              href={{
                                pathname: '/especifico',
                                query: { id: elem.id }
                              }}
                            >
                              {elem.name}
                            </MyLink>
                          </Menu.Item>
                        )
                      })
                    }
                  </div>
                </Menu.Items>
              </Menu>
            </div>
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
          </div>
        </div>
      </div>
    ) : (
      <div className="h-full grid-rows-2">
        <AdminTopBanner/>
        <div className="relative flex items-center justify-between h-20 h-auto px-4 py-2 bg-white shadow-2xl bg-opacity-70 ">
          <div className="relative h-12 w-60">
            <Image src="/img/logo3.png" alt="Logo" layout="fill" objectFit="contain" />
          </div>
          <div className="flex items-center justify-between hidden w-full h-full mx-3 my-2 ml-8 lg:flex ">
            <div className="flex items-center justify-end h-full mr-20 font-semibold tracking-tighter text-black">
              {
                levels && levels.map((elem: any) => {
                  return (
                    <Link href={{
                      pathname: '/especifico',
                      query: { id: elem.id }
                    }}>
                      <button className="block h-full px-6 py-4 bg-none hover:bg-gray-500 hover:bg-opacity-25">
                        <div className="flex items-center justify-start">
                          <p className="text-sm">
                            {elem.name}
                          </p>
                          <ChevronDownIcon className="w-5 " />
                        </div>
                      </button>
                    </Link>
                  )
                })
              }
            </div>
          </div>
          <div className="flex items-center justify-end h-full font-normal tracking-tighter text-black ">
            <div className='relative pr-1 lg:hidden lg:pr-8'>
              <Menu as="div" className="relative inline-block text-left">
                <div className="mr-2">
                  <Menu.Button className="inline-flex justify-center w-full px-1 py-1 text-sm font-medium lg:px-4 lg:py-2 rounded-md hover:bg-opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75">
                    <MenuIcon className='w-8 h-8'/>
                  </Menu.Button>
                </div>
                <Menu.Items className="absolute right-0 w-56 mt-2 bg-white shadow-lg z-90 origin-top-right divide-y divide-gray-100 rounded-md ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="px-1 py-1">
                    {
                      levels && levels.map((elem: any, index:number) => {
                        return (
                          <Menu.Item>
                            <MyLink 
                              key={index}
                              className="flex items-center w-full px-2 py-2 text-sm hover:bg-gray-200 group rounded-md" 
                              href={{
                                pathname: '/especifico',
                                query: { id: elem.id }
                              }}
                            >
                              {elem.name}
                            </MyLink>
                          </Menu.Item>
                        )
                      })
                    }
                  </div>
                </Menu.Items>
              </Menu>
            </div>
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
          </div>
        </div>
      </div>
    )
  )
}
export default TopBanner;
