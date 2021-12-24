import React, { useEffect, useState } from 'react'
import { Sidebar } from 'primereact/sidebar';
import { Accordion, AccordionTab } from 'primereact/accordion';
import HeaderNav from './HeaderNav';
import { getNavigationData } from 'api/FetchData/rest/LevelsFetch';
import { Navigation, FileFolder } from 'types/NavigationTypes';
import { useRouter } from 'next/router';

const SidebarNav = ({ session, origin, bread }: any) => {
  const router = useRouter();
  const [visible, setVisible] = useState(false)
  const [firstLevel, setFirstLevel] = useState<any>(null);
  const [secondLevel, setSecondLevel] = useState<any>(null);
  const [navigationData, setNavigationData] = useState<Navigation>();
  const [indexFile, setIndexFile] = useState<any>(null);

  const goToPage = (id: any, route: any) => { router.push({ pathname: `/${route}`, query: { id: id } }) }

  useEffect(() => {
    const request = async () => {
      const resp = await getNavigationData(session?.accessToken);
      const data = await resp.data;
      setNavigationData(data[0])
    }

    request();

  }, [])
  useEffect(() => {
    if (origin.from == 0 && navigationData) {
      navigationData.level_recursivo_navigation.map((elem: Navigation, index: number) => {
        if (origin.id == elem.id)
          setFirstLevel(index)
      })
    } else if (origin.from == 1 && navigationData) {
      navigationData.level_recursivo_navigation.map((elem: Navigation, index: number) => {
        elem.level_recursivo_navigation.map((sub_elem: Navigation, index2: number) => {
          if (origin.id == sub_elem.id) {
            setFirstLevel(index);
            setSecondLevel(index2);
          }
        })
      })
    } else {
      navigationData?.files.map((file: FileFolder) => {
        if (file.id == origin.id) {
          setIndexFile(file.id)
          return;
        }
      })
      if (!indexFile) {
        navigationData?.level_recursivo_navigation.map((elem: Navigation, index: number) => {
          elem.files.map((file: FileFolder, index2: number) => {
            if (file.id == origin.id) {
              setIndexFile(file.id);
              setFirstLevel(index)
            }
          })
          elem.level_recursivo_navigation.map((subElem: Navigation, index3: number) => {
            subElem.files.map((sbFile: FileFolder, index4) => {
              if (sbFile.id == origin.id) {
                setIndexFile(sbFile.id);
                setFirstLevel(index);
                setSecondLevel(index3);
              }
            })

          })
        })
      }

    }
  }, [navigationData, origin])

  return (
    <div>
      <div className="fixed top-1/2 left-5" onClick={() => { setVisible(true) }}>
        <i className="pi pi-th-large text-white bg-var2-pantone-inco p-2 rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer"
          style={{ 'fontSize': '1.5em' }}
        />
      </div>
      {console.log(firstLevel)}
      <div className="side-acordion-bar">
        <Sidebar
          icons={() => (
            <React.Fragment>
              <div className="text-left pr-16 text-colorfont font-extrabold text-lg">
                Arbol de Navegación
              </div>
            </React.Fragment>
          )}
          className="p-sidebar-md "
          visible={visible}
          position="left"
          onHide={() => setVisible(false)}
          style={{ height: '90%', 'box-shadow': '0 0 6px 2px rgba(92, 195, 192)', 'border-radius': '10px' }}
        >
          <Accordion activeIndex={firstLevel}>
            {
              navigationData?.level_recursivo_navigation.map((nav: Navigation, index: number) => {
                return (
                  <AccordionTab header={<HeaderNav nombre={nav.name} nivel={0} id={nav.id} />} headerClassName={`${index == firstLevel ? 'activeNavigation' : ''} w-full`}>
                    <Accordion activeIndex={secondLevel}>
                      {
                        nav.level_recursivo_navigation?.map((subNav: Navigation, index2: number) => {
                          return (
                            <AccordionTab header={<HeaderNav nombre={subNav.name} nivel={1} id={subNav.id} />} headerClassName={`${index2 == secondLevel ? 'activeNavigation' : ''}`}>
                              <div className="mt-2 flex flex-col space-y-1">
                                {
                                  subNav?.files.map((file: FileFolder, index: number) => {
                                    if (file.id == indexFile)
                                      return (
                                        <div className="p-3 text-white bg-gray-700 border-l-2 border-gray-900 flex text-sm">
                                          <i className="pi pi-folder mr-2" />{file.name}
                                        </div>
                                      )
                                    else
                                      return (
                                        <div className="p-3 text-black bg-gray-300 border-l-2 border-gray-900 flex text-sm">
                                          <i className="pi pi-folder mr-2" />{file.name}
                                          <div className='flex justify-end ml-6'>
                                            <button className='text-white hover:shadow-side-folder-link' onClick={() => { goToPage(file.id, '/document') }}>
                                              <i className='pi pi-external-link p-1 rounded-xl' />
                                            </button>
                                          </div></div>
                                      )
                                  })
                                }
                              </div>
                            </AccordionTab>
                          )
                        })
                      }
                    </Accordion>

                    <div className="mt-2 flex flex-col space-y-1">
                      {
                        nav?.files.map((file: FileFolder, index: number) => {
                          if (file.id == indexFile)
                            return (
                              <div className="p-3 text-white bg-gray-700 border-l-2 border-gray-900 flex text-sm">
                                <i className="pi pi-folder mr-2" />{file.name}
                              </div>
                            )
                          else
                            return (
                              <div className="p-3 text-black bg-gray-300 border-l-2 border-gray-900 flex text-sm">
                                <i className="pi pi-folder mr-2" />{file.name}
                                <div className='flex justify-end ml-6'>
                                  <button className='text-white hover:shadow-side-folder-link' onClick={() => { goToPage(file.id, '/document') }}>
                                    <i className='pi pi-external-link p-1 rounded-xl' />
                                  </button>
                                </div></div>
                            )
                        })
                      }
                    </div>
                  </AccordionTab>
                )
              })
            }
          </Accordion>
          <div className="mt-2 flex flex-col space-y-1">
            {
              navigationData?.files.map((file: FileFolder, index: number) => {
                if (file.id == indexFile)
                  return (
                    <div className="p-3 text-white bg-gray-700 border-l-2 border-gray-900 flex text-sm">
                      <i className="pi pi-folder mr-2" />{file.name}
                    </div>
                  )
                else
                  return (
                    <div className="p-3 text-black bg-gray-300 border-l-2 border-gray-900 flex text-sm">
                      <i className="pi pi-folder mr-2" />{file.name}
                      <div className='flex justify-end ml-6'>
                        <div className='text-white hover:shadow-side-folder-link' onClick={() => { goToPage(file.id, '/document') }}>
                          <i className='pi pi-external-link p-1 rounded-xl' />
                        </div>
                      </div>
                    </div>
                  )
              })
            }
          </div>
        </Sidebar>
      </div>
    </div>
  )
}

export default SidebarNav