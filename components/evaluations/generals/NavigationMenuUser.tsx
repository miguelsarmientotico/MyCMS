import { Fragment, useState, useEffect } from 'react'
import { Disclosure, Transition, Menu } from '@headlessui/react';
import { LogoutIcon, MenuIcon, XIcon } from '@heroicons/react/outline';
import { useRouter } from 'next/router';
import { useSession, signOut } from 'next-auth/client';
import axios from 'axios';
import { logoutService } from 'api/FetchData/evaluations/Evaluations';
import Link from 'next/link';
import TopBanner from 'components/evaluations/generals/TopBanner';

const navigationUser = [
  { name: 'Examenes', path: "/evaluacion/EvaluacionExamenes", index: 0 },
  { name: 'Resultados', path: "/evaluacion/EvaluacionResultados", index: 1 },
]

const NavigationMenuUser: React.FunctionComponent = () => {
  const Router = useRouter();
  const [session, loading] = useSession();
  const [currentNav, setCurrentNav] = useState<any>(navigationUser);

  function classNames(...classes: any) {

    return classes.filter(Boolean).join(' ')
  }

  const handleSignOut = async () => {
    try {
      const resp = await logoutService(session?.accessToken);
      if (resp) {
        const res: any = await signOut({
          callbackUrl: `/login`,
          redirect: true
        });
      }
    } catch (err) {
      console.log(err);
    }
  }

  const isCurrentNav = (e: any) => {
    if (e.path == Router.pathname) {
      return true
    }
    return false;
  }
 
  const selectTab = (e: any) => {
    Router.push(e.path)
  }


  return (
    <div>
    <TopBanner></TopBanner>
    <Disclosure as="nav" className="bg-colorbottom1 ">
      {({ open }) => (
        <>
          <div className="max-w-8xl mx-10 md:mx-36">
            <div className="relative flex items-stretch justify-between h-20">
              <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                {/* Mobile menu button*/}
                <Disclosure.Button className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                  <span className="sr-only">Menu</span>
                  {open ? (
                    <XIcon className="block h-6 w-6" aria-hidden="true" />
                  ) : (
                    <MenuIcon className="block h-6 w-6" aria-hidden="true" />
                  )}
                </Disclosure.Button>
              </div>
              <div className="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start">
                <div className="flex-shrink-0 flex items-center">
                  {/**Display Solo Logo de acuerdo al tamaño de la pantalla */}
                  <img
                    className="block lg:hidden h-8 w-14"
                    src="/img/logoSolo.png"
                    alt="Workflow"
                  />
                  {/**Display Logo y texto de acuerdo al tamaño de la pantalla */}
                  <img
                    className="hidden lg:block h-8 w-auto"
                    src="/img/logo2.png"
                    alt="Workflow"
                  />
                </div>
                <div className="hidden sm:block sm:ml-6 self-end">
                  <div className="flex">
                    {currentNav?.map((item: any) => {
                      if (isCurrentNav(item)) {
                        return (
                          <div>
                            <button onClick={() => { selectTab(item) }}
                              className="bg-gray-800 bg-opacity-50 text-white px-6 py-4 text-sm font-medium"
                            >
                              {item.name}
                            </button>
                            <div className="w-full h-0.5 bg-gray-50"></div>
                          </div>
                        )
                      } else {
                        return (
                          <div>
                            <button onClick={() => { selectTab(item) }}
                              className="text-gray-300 hover:bg-gray-800 hover:bg-opacity-50 hover:text-white px-6 py-4 text-sm font-medium"
                            >
                              {item.name}
                            </button>
                            <div className="w-full h-0.5"></div>
                          </div>
                        )
                      }
                    })}
                  </div>
                </div>
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                {/* Profile dropdown */}
                <Menu as="div" className="relative ml-3">
                  <div>
                    
                  </div>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                   
                  </Transition>
                </Menu>
              </div>
            </div>
          </div>


          <Transition
            enter="transition duration-100 ease-out"
            enterFrom="transform scale-95 opacity-0"
            enterTo="transform scale-100 opacity-100"
            leave="transition duration-75 ease-out"
            leaveFrom="transform scale-100 opacity-100"
            leaveTo="transform scale-95 opacity-0">
            <Disclosure.Panel className="sm:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {currentNav?.map((item: any) => {
                  if (isCurrentNav(item)) {
                    return (
                      <button onClick={() => { selectTab(item) }}
                        className="bg-gray-900 text-white block px-3 py-2 rounded-md text-base font-medium"
                      >
                        {item.name}
                      </button>
                    )
                  } else {
                    return (
                      <button onClick={() => { selectTab(item) }}
                        className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                      >
                        {item.name}
                      </button>
                    )
                  }
                })}
              </div>
            </Disclosure.Panel>
          </Transition>

         
        </>
      )}
    </Disclosure>
  </div>
  )
}

export default NavigationMenuUser
