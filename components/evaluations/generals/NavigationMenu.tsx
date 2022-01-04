import { Fragment, useState, useEffect } from 'react'
import { Disclosure, Transition, Menu } from '@headlessui/react';
import { LogoutIcon, MenuIcon, XIcon } from '@heroicons/react/outline';
import { useRouter } from 'next/router';
import { useSession, signOut } from 'next-auth/client';
import axios from 'axios';
import { logoutService } from 'api/FetchData/evaluations/Evaluations';
import Link from 'next/link';
const navigationAdmin = [
  { name: 'Preguntas', path: "/evaluacion/admin/QuestionManager", index: 0 },
  { name: 'Examenes', path: "/admin/evaluations/ExamManager", index: 1 },
  { name: 'Resultados', path: "/admin/evaluations/ResultManager", index: 2 },
  { name: 'Usuarios', path: "/admin/evaluations/UserManager", index: 3 },
  { name: 'Capsulas', path: "/admin/evaluations/CapsuleManager", index: 4 },
]

interface Rol {
  slug: string,
  "full-access": number
}

const NavigationMenu: React.FunctionComponent = () => {
  const Router = useRouter();
  const [session, loading] = useSession();
  const [currentNav, setCurrentNav] = useState<any>(navigationAdmin);
  const [name, setName] = useState<any>();
  const [email, setEmail] = useState<any>();
  const navigation = [
    { name: 'Dashboard', href: '#', current: false },
    { name: 'Documentos', href: '/admin/files/FileSection', current: false },
    { name: 'Imagen Nivel', href: '/admin/imagelevel/ImageSection', current: false },
    { name: 'Evaluaciones', href: '/evaluacion/admin/QuestionManager', current: false },
  ]

  function classNames(...classes: any) {

    return classes.filter(Boolean).join(' ')
  }

  const handleSignOut = async () => {
    try {
      const resp = await logoutService(session?.accessToken);
      if (resp) {
        const res: any = await signOut({
          callbackUrl: process.env.apiURL + `/login`,
          redirect: false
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
    Router.push(e.path);
  }
  useEffect(() => {
    if (session) {
      setName(session.user);
      setEmail(session.email)
    }
  }, [session]);

  return (
    <div>
      <Disclosure as="nav" className="bg-black">
        {({ open }) => (
          <>
            <div className="px-2 mx-auto max-w-8xl sm:px-6 lg:px-8">
              <div className="relative flex items-center justify-between h-10">
                <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                  {/* Mobile menu button*/}
                  <Disclosure.Button className="inline-flex items-center justify-center p-2 text-gray-400 rounded-md hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                    <span className="sr-only">Open main menu</span>
                    {open ? (
                      <XIcon className="block w-6 h-6" aria-hidden="true" />
                    ) : (
                      <MenuIcon className="block w-6 h-6" aria-hidden="true" />
                    )}
                  </Disclosure.Button>
                </div>
                <div className="flex items-center justify-center flex-1 sm:items-stretch sm:justify-start">
                  <div className="hidden sm:block sm:ml-1">
                    <div className="flex space-x-4">
                      {navigation.map((item) => (
                        <Link href={item.href}>
                          <button
                            key={item.name}
                            className={classNames(
                              item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                              'px-3 py-2 rounded-md text-sm font-medium'
                            )}
                            aria-current={item.current ? 'page' : undefined}
                          >
                            {item.name}
                          </button>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                  {/* Profile dropdown */}
                  <Menu as="div" className="relative ml-3">
                    <div>
                      <Menu.Button className="flex text-sm bg-gray-800 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                        <span className="sr-only">Usuario</span>
                        {
                          session && session.image ?
                            (
                              <img
                                className="w-8 h-8 rounded-full"
                                src={"" + session.image}
                                alt=""
                              />
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 rounded-full" fill="none" viewBox="0 0 24 24" stroke="white">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            )
                        }

                      </Menu.Button>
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
                     <Menu.Items className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                        <Menu.Item>
                          {({ active }) => (
                            <a
                              href="#"
                              className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                            >
                              {session?.user}
                            </a>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <a
                              href="#"
                              className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                            >
                              {session?.email + ""}
                            </a>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <div onClick={() => {
                              Router.push('/evaluacion/EvaluacionExamenes')
                            }}

                              className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700 cursor-pointer')}
                            >
                              Vista Usuario
                            </div>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <div onClick={() => {

                              Router.push('/admin/evaluations/QuestionManager')
                            }}
                              className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700 cursor-pointer')}
                            >
                              Vista Administrador
                            </div>
                          )}
                        </Menu.Item>

                        <Menu.Item>
                          {({ active }) => (
                            <a href="#"
                              onClick={() => handleSignOut()}
                              className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                            >
                              Cerrar Sesión
                            </a>
                          )}
                        </Menu.Item>
                      </Menu.Items>
                    </Transition>
                  </Menu>
                </div>
              </div>
            </div>

            <Disclosure.Panel className="sm:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={classNames(
                      item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                      'block px-3 py-2 rounded-md text-base font-medium'
                    )}
                    aria-current={item.current ? 'page' : undefined}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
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

            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                <Menu.Item>
                  {({ active }) => (
                    <a
                      href="#"
                      className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                    >
                      {session?.user}
                    </a>
                  )}
                </Menu.Item>
                <Menu.Item>
                  {({ active }) => (
                    <a
                      href="#"
                      className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                    >
                      {session?.email + ""}
                    </a>
                  )}
                </Menu.Item>
                <Menu.Item>
                  {({ active }) => (
                    <a
                      href="#"
                      className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                    >
                      Settings
                    </a>
                  )}
                </Menu.Item>
                <Menu.Item>
                  {({ active }) => (
                    <a
                      onClick={() => handleSignOut()}
                      className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                    >
                      Cerrar Sesión
                    </a>
                  )}
                </Menu.Item>
              </Menu.Items>
            </Transition>
          </>
        )}
      </Disclosure>
    </div>
  )
}

export default NavigationMenu
