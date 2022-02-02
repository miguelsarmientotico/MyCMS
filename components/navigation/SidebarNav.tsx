import React, { useEffect, useState } from 'react'
import { Sidebar } from 'primereact/sidebar';
import { Accordion, AccordionTab } from 'primereact/accordion';
import HeaderNav from './HeaderNav';
import { getNavigationData } from 'api/FetchData/rest/LevelsFetch';
import { Navigation, FileFolder, FilesChild } from 'types/NavigationTypes';
import { useRouter } from 'next/router';
import { TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_INTERACTIVO_DE_PROCEDIMIENTO, TIPO_TROUBLESHOOTING, TIPO_BUILDER, TIPO_SISTEMA_EVALUACION } from 'types/FolderTypes';

const SidebarNav = ({ session, origin, reload }: any) => {
  const router = useRouter();
  const [visible, setVisible] = useState(false)
  const [firstLevel, setFirstLevel] = useState<any>(null);
  const [secondLevel, setSecondLevel] = useState<any>(null);
  const [navigationData, setNavigationData] = useState<Navigation>();
  const [indexFile, setIndexFile] = useState<any>(null);

  const goToPage = (id: any, route: any) => { router.push({ pathname: `/${route}`, query: { id: id } }) }
  console.log(reload);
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
      navigationData.children.map((elem: Navigation, index: number) => {
        if (origin.id == elem.id)
          setFirstLevel(index)
      })
    }
    else if (origin.from == 1 && navigationData) {
      navigationData.children.map((elem: Navigation, index: number) => {
        elem.children.map((sub_elem: Navigation, index2: number) => {
          if (origin.id == sub_elem.id) {
            setFirstLevel(index);
            setSecondLevel(index2);
          }
        })
      })
    }
    else {
      navigationData?.files_childs.map((file: FilesChild) => {
        if (file.id == origin.id) {
          setIndexFile(file.id)
          return;
        }
      })
      if (!indexFile) {
        navigationData?.children.map((elem: Navigation, index: number) => {
          elem.files_childs.map((file: FilesChild, index2: number) => {
            if (file.id == origin.id) {
              setIndexFile(file.id);
              setFirstLevel(index)
            }
          })
          elem.children.map((subElem: Navigation, index3: number) => {
            subElem.files_childs.map((sbFile: FilesChild, index4) => {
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
  }, [navigationData, origin, reload])

  const getTotalRecentDocuments = (files: any) => {
    let amount = 0;
    files.map((file: FilesChild) => {
      amount = amount + file?.count_documents_recent + file?.count_equipments_recent;
    })
    return amount;
  };

  const link_sistema_evaluacion = () => {
    if (session?.rol == 'admin') {
      return { path: "/evaluacion/admin/QuestionManager", query: {} }
    } else {
      return { path: "/evaluacion/EvaluacionExamenes", query: {} }
    }
  }
  const link_tipo_documento = (documentType: any, file: any) => {

    switch (parseInt(documentType)) {
      case TIPO_SISTEMA_EVALUACION:
        return link_sistema_evaluacion();
      case TIPO_INTERACTIVO:
        return { path: "/interactivo", query: { id: file.id } }
      case TIPO_PFD:
        return { path: file.description, query: { id: file.id } }
      case TIPO_PIDS:
        return { path: "", query: { id: file.id } }
      case TIPO_INTERACTIVO_DE_PROCEDIMIENTO:
        return { path: "", query: { id: file.id } }
      case TIPO_TROUBLESHOOTING:
        return { path: "/troubleshooting", query: { id: file.id } }
      case TIPO_BUILDER:
        return { path: "/build/BuildContainer", query: { id: file.id, type: 1 } }
      default: {
        if (file.is_pdf && !file.is_video)
          return { path: "/document", query: { id: file.id } }
        else if (!file.is_pdf && file.is_video)
          return { path: "/video/multimedia", query: { id: file.id } }
        else
          return { path: "/document", query: { id: file.id } }
      }
    }
  }


  return (
    <div>
      <div className="fixed top-1/2 left-5" onClick={() => { setVisible(true) }}>
        <i className="pi pi-th-large text-white bg-var2-pantone-inco p-2 rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer"
          style={{ 'fontSize': '1.5em' }}
        />
      </div>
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
              navigationData?.children.map((nav: Navigation, index: number) => {
                let amountLevel = getTotalRecentDocuments(nav.files_childs);
                return (
                  <AccordionTab header={<HeaderNav nombre={nav.name} nivel={0} id={nav.id} amount={amountLevel} />} headerClassName={`${index == firstLevel ? 'activeNavigation' : ''} w-full`}>
                    <Accordion activeIndex={secondLevel}>
                      {
                        nav.children?.map((subNav: Navigation, index2: number) => {
                          let amountLvl2 = getTotalRecentDocuments(subNav.files_childs)
                          return (
                            <AccordionTab header={<HeaderNav nombre={subNav.name} nivel={1} id={subNav.id} amount={amountLvl2} />} headerClassName={`${index2 == secondLevel ? 'activeNavigation' : ''}`}>
                              <div className="mt-2 flex flex-col space-y-1">
                                {
                                  subNav?.files_childs.map((file: FilesChild, index: number) => {
                                    let recentDocs = file.count_documents_recent + file.count_equipments_recent;
                                    if (file.id == indexFile)
                                      return (
                                        <div className="p-3 text-white bg-gray-700 border-l-2 border-gray-900 flex text-sm">
                                          <i className="pi pi-folder mr-2" />{file.name}
                                          {recentDocs > 0 && <div className='flex ml-2 shadow-navbtn rounded-full w-6 h-6 text-white bg-yellow-inco items-center justify-center'>{recentDocs}</div>}
                                        </div>
                                      )
                                    else
                                      return (
                                        <div className="p-3 text-black bg-gray-300 border-l-2 border-gray-900 flex text-sm">
                                          <i className="pi pi-folder mr-2" />{file.name}
                                          {recentDocs > 0 && <div className='flex ml-2 shadow-navbtn rounded-full w-6 h-6 text-white bg-yellow-inco items-center justify-center'>{recentDocs}</div>}
                                          <div className='flex justify-end ml-6'>
                                            <button className='text-white hover:shadow-side-folder-link' onClick={() => {
                                              const resp = link_tipo_documento(file.documentType, file);
                                              router.push({
                                                pathname: resp.path,
                                                query: resp.query
                                              })
                                            }}>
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
                        nav?.files_childs.map((file: FilesChild, index: number) => {
                          let recentDocs = file.count_documents_recent + file.count_equipments_recent;
                          if (file.id == indexFile)
                            return (
                              <div className="p-3 text-white bg-gray-700 border-l-2 border-gray-900 flex text-sm">
                                <i className="pi pi-folder mr-2" />{file.name}
                                {recentDocs > 0 && <div className='flex ml-2 shadow-navbtn rounded-full w-6 h-6 text-white bg-yellow-inco items-center justify-center'>{recentDocs}</div>}
                              </div>
                            )
                          else
                            return (
                              <div className="p-3 text-black bg-gray-300 border-l-2 border-gray-900 flex text-sm">
                                <i className="pi pi-folder mr-2" />{file.name}
                                {recentDocs > 0 && <div className='flex ml-2 shadow-navbtn rounded-full w-6 h-6 text-white bg-yellow-inco items-center justify-center'>{recentDocs}</div>}
                                <div className='flex justify-end ml-6'>
                                  <button className='text-white hover:shadow-side-folder-link' onClick={() => {
                                    const resp = link_tipo_documento(file.documentType, file);
                                    router.push({
                                      pathname: resp.path,
                                      query: resp.query
                                    })
                                  }}>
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
              navigationData?.files_childs.map((file: FilesChild, index: number) => {
                let recentDocs = file.count_documents_recent + file.count_equipments_recent;
                if (file.id == indexFile)
                  return (
                    <div className="p-3 text-white bg-gray-700 border-l-2 border-gray-900 flex text-sm">
                      <i className="pi pi-folder mr-2" />{file.name}
                      {recentDocs > 0 && <div className='flex ml-2 shadow-navbtn rounded-full w-6 h-6 text-white bg-yellow-inco items-center justify-center'>{recentDocs}</div>}
                    </div>
                  )
                else
                  return (
                    <div className="p-3 text-black bg-gray-300 border-l-2 border-gray-900 flex text-sm">
                      <i className="pi pi-folder mr-2" />{file.name}
                      {recentDocs > 0 && <div className='flex ml-2 shadow-navbtn rounded-full w-6 h-6 text-white bg-yellow-inco items-center justify-center'>{recentDocs}</div>}
                      <div className='flex justify-end ml-8'>
                        <div className='text-white hover:shadow-side-folder-link' onClick={() => {
                          const resp = link_tipo_documento(file.documentType, file);
                          router.push({
                            pathname: resp.path,
                            query: resp.query
                          })
                        }}>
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