import { Dialog, Transition } from '@headlessui/react'
import { Fragment, useState } from 'react'
import AlertModalInfo from './AlertModalInfo';

const AlertModal = ({ titulo, mensaje, tipo, closeModalAlert, alertOpen, actionFunction, update }: any) => {
  const [modalInfo, setModalInfo] = useState(false);
  const [info, setInfo] = useState<any>();

  const openModalInfo = () => {
    setModalInfo(true);
  }
  const closeModalInfo = () => {
    setModalInfo(false);
    update();
  }
  
  const setSucess = (info:any) => {
    setInfo(info);
    openModalInfo();  
  }
  
  

  return (
    <div>
      <AlertModalInfo stateModal={modalInfo} closeModalInfo={closeModalInfo} info={info} update={update}/>
      <Transition appear show={alertOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-10 overflow-y-auto bg-black bg-opacity-50"
          onClose={() => {
            closeModalAlert();
          }}
        >
          <div className="min-h-screen px-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="fixed inset-0" />
            </Transition.Child>

            {/* This element is to trick the browser into centering the modal contents. */}
            <span
              className="inline-block h-screen align-middle"
              aria-hidden="true"
            >
              &#8203;
            </span>
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
                {
                  tipo == 1 ? (
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-white flex bg-red-500 p-2 rounded-md"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-white">{titulo}</span>
                    </Dialog.Title>
                  ) : (
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-white flex bg-green-500 p-2 rounded-md"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-white">{titulo}</span>
                    </Dialog.Title>
                  )
                }
                <div className="mt-2">
                  <div className="text-sm text-gray-500 flex flex-col">
                    <div>La siguiente pregunta sera eliminada: </div>
                    <div dangerouslySetInnerHTML={{ __html: mensaje }} />
                  </div>
                </div>


                {
                  tipo == 1 ? (
                    <div className="mt-4 flex flex-row-reverse">
                      <button
                        type="button"
                        className="inline-flex mx-1 justify-center px-4 py-2 text-sm font-medium text-white bg-green-200 border border-transparent rounded-md hover:bg-green-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                        onClick={() => {
                          closeModalAlert();
                        }}
                      >
                        Cancelar
                      </button>

                      <button
                        type="button"
                        className="inline-flex mx-1 justify-center px-4 py-2 text-sm font-medium text-white bg-red-400 border border-transparent rounded-md hover:bg-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                        onClick={() => {
                          actionFunction(setSucess);
                          closeModalAlert();
                        }}
                      >
                        Confirmar
                      </button>
                    </div>
                  ) :
                    (
                      <div className="mt-4 flex flex-row-reverse">
                        <button
                          type="button"
                          className="inline-flex mx-1 justify-center px-4 py-2 text-sm font-medium text-white bg-green-300 border border-transparent rounded-md hover:bg-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                          onClick={() => {
                            closeModalAlert();
                          }}
                        >
                          Cancelar
                        </button>
                      </div>
                    )
                }
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </div>
  )
}

export default AlertModal
