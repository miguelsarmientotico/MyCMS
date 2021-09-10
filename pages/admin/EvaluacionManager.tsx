import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import AdminTopBanner from 'components/AdminTopBanner';
import { Disclosure, Menu, Transition } from '@headlessui/react';
import { ChevronRightIcon, MenuIcon, XIcon } from '@heroicons/react/outline';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type CustomTab = {
  name: string,
  index: number,
  current: boolean
}

const navigation = [
  { name: 'Examenes', index: 0, current: true },
  { name: 'Resultados', index: 1, current: false },
]
function classNames(...classes: any) {
  return classes.filter(Boolean).join(' ')
}
const EvaluacionManager: React.FunctionComponent = () => {
  const [tab, setTab] = useState<number>(0);
  useEffect(() => {

  }, [navigation]);
  const selectTab = (current: number) => {
    setTab(current);
  }

  return (
    <div>
      <AdminTopBanner />
      <Disclosure as="nav" className="bg-black bg-opacity-50">
        {({ open }) => (
          <>
            <div className="max-w-8xl mx-72 sm:px-6 lg:px-8">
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
                <div className="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start ">
                  <div className="flex-shrink-0 flex items-center">
                    {/**Display Solo Logo de acuerdo al tamaño de la pantalla */}
                    <img
                      className="block lg:hidden h-8 w-auto"
                      src="/img/logo2.png"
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
                      {navigation.map((item) => {
                        if (item.index == tab) {
                          return (
                            <div>
                              <button onClick={() => { selectTab(item.index) }}
                                className="bg-gray-900 text-white px-6 py-4 text-sm font-medium"
                              >
                                {item.name}
                              </button>
                              <div className="w-full h-0.5 bg-white"></div>
                            </div>
                          )
                        } else {
                          return (
                            <div>
                              <button onClick={() => { selectTab(item.index) }}
                                className="text-gray-300 hover:bg-gray-700 hover:text-white px-6 py-4 text-sm font-medium"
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
                <Transition
                  enter="transition duration-100 ease-out"
                  enterFrom="transform scale-95 opacity-0"
                  enterTo="transform scale-100 opacity-100"
                  leave="transition duration-75 ease-out"
                  leaveFrom="transform scale-100 opacity-100"
                  leaveTo="transform scale-95 opacity-0">
                  <Disclosure.Panel className="sm:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                      {navigation.map((item) => {
                        if (item.index == tab) {
                          return (
                            <button onClick={() => { selectTab(item.index) }}
                              className="bg-gray-900 text-white block px-3 py-2 rounded-md text-base font-medium"
                            >
                              {item.name}
                            </button>
                          )
                        } else {
                          return (
                            <button onClick={() => { selectTab(item.index) }}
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
              </div>
            </div>
          </>
        )}
      </Disclosure>
      <div className="mx-72 bg-red-800 bg-opacity-50 max-w-8xl">
        <p>
          Textos expositivos: Los textos expositivos tienen como característica principal que intentan transmitir conocimientos técnicos a un público que no está especializado en dicho ámbito. Por lo tanto, el emisor debe adecuar su mensaje para que sea comprensible. Además, los textos expositivos deben ser objetivos. Ejemplos de textos expositivos son los libros de divulgación científica.
          Texto informativo: Es un tipo de texto que busca dar a conocer hechos o circunstancias concretas reales de forma rápida. Por ejemplo, una noticia en un periódico es un texto informativo.
        </p>
      </div>
    </div>
  );
}

(EvaluacionManager as PageWithLayoutType).layout = MainLayout;

export default EvaluacionManager;
