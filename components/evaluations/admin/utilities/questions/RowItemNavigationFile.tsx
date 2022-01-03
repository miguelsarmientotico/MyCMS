import { Fragment, useState } from "react";
import { Menu, Transition } from "@headlessui/react";
import { useRouter } from "next/router";
import { changeContainerQuestionState } from 'api/FetchData/evaluations/Evaluations'
import { useSession } from "next-auth/client";
import ResultAction from "../../common/ResultAction";
import ResultActionWithResponse from "../../common/ResultActionWithResponse";


const RowItemNavigationFile = ({ files, update }: any) => {
  const router = useRouter();
  const [session, loading] = useSession();
  const [modal, setModal] = useState(false);
  const [resp, setresp] = useState(0);
  const [loader, setLoader] = useState(false);
  const [result, setResult] = useState("");
  const closeModal = () => {
    setModal(false);
  }
  const openModal = () => {
    setModal(true);
  }
  const reset = () => { setLoader(false) }



  const updateContainer = async (newStatus: any) => {
    if (newStatus != files.have_questions) {
      try {
        openModal();
        const resp = await changeContainerQuestionState(files.id, newStatus, session?.accessToken);

        setresp(resp.status);
        setResult("Operación realizada con éxito")
        setLoader(true);
        update();
      } catch (error: any) {
        if (error.response) {
          /*
           * The request was made and the server responded with a
           * status code that falls out of the range of 2xx
           */
          //console.log(error.response.data);
          //console.log(error.response.status);
          //console.log(error.response.headers);
          setresp(error.response.status);
          setResult("Ocurrio un error, la carpeta contiene preguntas");
          setLoader(true);
        } else if (error.request) {
          /*
           * The request was made but no response was received, `error.request`
           * is an instance of XMLHttpRequest in the browser and an instance
           * of http.ClientRequest in Node.js
           */
          //console.log(error.request);
          setresp(500);
          setResult("Ocurrio un error con el Servidor, intentelo mas tarde");
          setLoader(true);
        } else {
          // Something happened in setting up the request and triggered an Error
          //console.log('Error', error.message);
          setresp(500);
          setResult("Ocurrio un error con el Servidor, intentelo mas tarde");
          setLoader(true);
        }
      }
    }
  }

  return (
    <div className="my-5 hover:bg-hover-skyblue flex cursor-pointer" >
      <ResultActionWithResponse closeModal={closeModal} state={modal} response={resp} loading={loader} message={result} reset={reset} />
      <div className="flex flex-initial ml-5" onClick={(e) => {
        router.push({
          pathname: '/admin/evaluations/QuestionManager',
          query: { file: files.id }
        });
      }}>
        <div className="flex items-center text-black">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 4v12l-4-2-4 2V4M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div className="flex items-center">
          {
            files.have_questions ?
              (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#00ba72">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) :
              (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#EF4444">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )
          }
        </div>
        <div className="px-6 py-3 flex flex-col text-left">
          <div className="font-semibold">
            {
              files.name
            }
          </div>
          <div className="text-sm text-gray-400">
            {
              files.have_questions ? "Puede Contener Preguntas" : "No admite Preguntas"
            }
          </div>
        </div>
      </div>

      <div className="grid flex-1 p-3 justify-items-end">
        <div className="flex items-center">
          <Menu as="div" className="relative inline-block text-left">
            <div>
              <Menu.Button className="bg-black bg-opacity-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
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
              <Menu.Items className="absolute right-0 w-56 mt-2 origin-top-right bg-white divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black  z-10 ring-opacity-5 focus:outline-none">
                <div className="px-1 py-1 ">
                  <Menu.Item>
                    {({ active }) => (
                      <button onClick={(e) => {
                        updateContainer(1);
                      }}
                        className={`${active ? 'bg-gray-300' : 'bg-white'
                          } group flex rounded-md items-center w-full px-2 py-2 text-sm text-gray-900`}
                      >
                        {active ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                          </svg>
                        )}
                        Asignable
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button onClick={(e) => {
                        updateContainer(0);
                      }}
                        className={`${active ? 'bg-gray-300' : 'bg-white'
                          } group flex rounded-md items-center w-full px-2 py-2 text-sm text-gray-900`}
                      >
                        {active ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                          </svg>
                        )}
                        No asignable
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Transition>
          </Menu>

        </div>
      </div>
    </div>
  )
}

export default RowItemNavigationFile
