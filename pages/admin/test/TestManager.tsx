import PageWithLayoutType from '../../../types/pageWithLayout';
import MainLayout from '../../../layouts/mainLayout';
import AdminTopBanner from 'components/AdminTopBanner';
import { Disclosure, Transition } from '@headlessui/react';
import { MenuIcon, XIcon } from '@heroicons/react/outline';
import { useEffect, useState } from 'react';
import QuestionsManager from 'components/evaluations/admin/QuestionsManager';
import QuizManager from 'components/evaluations/admin/QuizManager';
import ResultManager from 'components/evaluations/admin/ResultManager';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/client';

const navigation = [
  { name: 'Preguntas', index: 0 },
  { name: 'Examenes', index: 1 },
  { name: 'Resultados', index: 2 }
]

const TestManager: React.FunctionComponent = () => {
  const [tab, setTab] = useState<number>(0);
  const selectTab = (current: number) => {
    setTab(current);
  }
  const Router = useRouter();
  const [session, loading] = useSession();
  useEffect(() => {
    if (!session && !loading) {
      Router.push('/login');
    }
  }, [session, loading])

  return (
    <div>
      <AdminTopBanner />
      <Disclosure as="nav" className="bg-black bg-opacity-50">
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
                      {navigation.map((item) => {
                        if (item.index == tab) {
                          return (
                            <div>
                              <button onClick={() => { selectTab(item.index) }}
                                className="bg-gray-900 text-white px-6 py-4 text-sm font-medium"
                              >
                                {item.name}
                              </button>
                              <div className="w-full h-0.5 bg-gray-50"></div>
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
          </>
        )}
      </Disclosure>
      <div className="mx-0 max-w-8xl sm:mx-6 xl:mx-72 ">
        {
          navigation.map((item) => {
            if (tab == 0 && item.index == tab) {
              return (
                <QuestionsManager />
              )
            } else if (tab == 1 && item.index == tab) {
              return (
                <QuizManager />
              )
            } else if (tab == 2 && item.index == tab) {
              return (
                <ResultManager />
              )
            }
          })
        }
      </div>
    </div>
  )
}
(TestManager as PageWithLayoutType).layout = MainLayout;
export default TestManager
