/* This example requires Tailwind CSS v2.0+ */
import { Fragment, useState, useEffect } from 'react'
import { Disclosure, Menu, Transition } from '@headlessui/react'
import { MenuIcon, XIcon } from '@heroicons/react/outline'
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/client';
import axios from 'axios';
import UserPasswordModal from './users/UserPasswordModal';
import router from 'next/router';

const navigation = [
  { name: 'Gestión de documentos', href: '/admin/files/FileSection', current: false },
  { name: 'Gestión de imágenes', href: '/admin/imagelevel/ImageSection', current: false },
  { name: 'Gestión de usuarios', href: '/admin/users/usersManager', current: false },
]
function classNames(...classes: any) {
  return classes.filter(Boolean).join(' ')
}

export default function AdminTopBanner() {
  const [session, loading] = useSession();
  const [name, setName] = useState<any>();
  const [email, setEmail] = useState<any>();
  const [statePerfil, setStatePerfil] = useState(false);
  useEffect(() => {
    if (session) {
      setName(session.user);
      setEmail(session.email)
    } else {
      router.push("/login");
    }
  }, [session]);

  const handleSignOut = async (e: any) => {
    try {
      console.log(e.accessToken);
      const logOut = await axios.post(process.env.apiURL + "/logout", {

      }, {
        headers: {
          accept: '*/*',
          'Authorization': "Bearer " + e.accessToken
        }
      });
      const resp = await logOut.data;
      console.log(resp);
      if (resp) {
        const res: any = await signOut({
          callbackUrl: `/login`,
          redirect: false
        });
      }
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <Disclosure as="nav" className="bg-black">
      {({ open }) => (
        <>
         <UserPasswordModal visible={statePerfil} close={() => { setStatePerfil(false) }} ></UserPasswordModal>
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
                <div className="flex items-center flex-shrink-0">
                  {/**Display Solo Logo de acuerdo al tamaño de la pantalla */}
                  <img
                    className="block lg:hidden h-8 w-auto"
                    src="/img/logo_antapacay_blanco.png"
                    alt="Workflow"
                  />
                  {/**Display Logo y texto de acuerdo al tamaño de la pantalla */}
                  <img
                    className="hidden lg:block h-8 w-auto"
                    src="/img/logo_antapacay_blanco.png"
                    alt="Workflow"
                  />
                </div>
                <div className="hidden sm:block sm:ml-6">
                  <div className="flex space-x-4">
                    {/* <Link href="/main">
                      <button
                        className={classNames(false ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                          'px-3 py-2 rounded-md text-sm font-medium'
                        )}
                        aria-current={false ? 'page' : undefined}
                      >
                        Inicio
                      </button>
                    </Link> */}
                    {session?.rol == 'admin' && navigation.map((item) => (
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
                    <Menu.Items className="absolute right-0 min-w-48 py-1 mt-2 bg-white shadow-lg origin-top-right rounded-md ring-1 ring-black ring-opacity-5 focus:outline-none z-20">
                      <Menu.Item>
                        {({ active }) => (
                          <a
                            href="#"
                            className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                          >
                            {name}
                          </a>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <a
                            href="#"
                            className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                          >
                            {email}
                          </a>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <a href="#"
                            onClick={() => { setStatePerfil(true) }}
                            className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
                          >
                            Cambiar Contraseña
                          </a>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <a href="#"
                            onClick={() => handleSignOut(session)}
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
  )
}
