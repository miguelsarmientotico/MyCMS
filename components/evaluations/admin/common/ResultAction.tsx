import React, { useEffect } from 'react'
const delay = (ms: any) => new Promise(res => setTimeout(res, ms));

const ResultAction = ({ closeModal, response, loading }: any) => {

  useEffect(() => {
    const endOperation = async () => {
      await delay(3000);
      closeModal();
    }
    if (loading)
      endOperation();
  }, [loading, response])

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50">
      <div className="z-30 w-4/12 h-auto transition-all rounded-md bg-white">
        {/*Titulo del modal*/}
        < div className={`${response != 200 && loading ? 'bg-red-400' : 'bg-green-400'} text-lg font-medium leading-6 text-white flex p-2 rounded-t-md`} >
          <span className="text-white font-bold">Respuesta</span>
        </div >
        {/*Contenido del Modal*/}
        < div className="mt-2" >
          {
            loading ? (
              <div className="h-full w-full text-xl text-center font-bold mt-3">
                {
                  response == 200 ? (
                    <div className="sm:m-3 xl:m-6 text-gray-700">
                      <img src="/utilities/ok.gif" className="mx-auto max-w-xs h-auto" />
                      Completado Correctamente
                    </div>
                  ) : (
                    <div className="sm:m-3 xl:m-6 text-gray-700">
                      <img src="/utilities/error.gif" className="mx-auto max-w-xs h-auto" />
                      Se produjo un Error
                    </div>
                  )
                }
              </div>
            ) : (
              <div className="h-full w-full">
                <img src="/utilities/loading.gif" className="mx-auto" />
              </div>
            )
          }
        </div >
      </div >
    </div >
  )
}

export default ResultAction
