import { useTransition, animated } from 'react-spring';
import React, { useEffect, useState } from 'react'
const delay = (ms: any) => new Promise(res => setTimeout(res, ms));

const ResultActionWithResponse = ({ closeModal, state, response, loading, message, reset }: any) => {

  const [animation, setAnimation] = useState(false);
  useEffect(() => {
    setAnimation(state)
  }, [state])
  const transition = useTransition(animation, {
    from: { x: -400, y: 0, opacity: 0 },
    enter: { x: 0, y: 0, opacity: 1 },
    leave: { x: 400, y: 0, opacity: 0 }
  })

  useEffect(() => {
    const endOperation = async () => {
      console.log("cerrando modal")
      await delay(3000);
      setAnimation(false);
      await delay(300);
      closeModal();
      reset();
    }
    if (loading) {
      endOperation();
    }

  }, [loading, response])

  return (
    <>
      {
        state ?
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50">
            {
              transition((style, item) =>
                item ?
                  <animated.div style={style} className="z-30 w-400 h-auto transition-all rounded-md bg-white">
                    {/*Titulo del modal*/}
                    < div className={`${response >= 299 && loading ? 'bg-red-400' : 'bg-green-400'} text-lg font-medium leading-6 text-white flex p-2 rounded-t-md`} >
                      <span className="text-white font-bold">Respuesta</span>
                    </div >
                    {/*Contenido del Modal*/}
                    < div className="mt-2" >
                      {
                        loading ? (
                          <div className="h-full w-full text-xl text-center font-bold mt-3">
                            {
                              response <= 299 ? (
                                <div className="sm:m-3 xl:m-6 text-gray-700">
                                  <img src="/utilities/ok.gif" className="mx-auto max-w-xs h-auto" />
                                  {message}
                                </div>
                              ) : (
                                <div className="sm:m-3 xl:m-6 text-gray-700">
                                  <img src="/utilities/error.gif" className="mx-auto max-w-xs h-auto" />
                                  {message}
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
                  </animated.div >
                  : null
              )
            }
          </div >
          : null
      }
    </>
  )
}

export default ResultActionWithResponse