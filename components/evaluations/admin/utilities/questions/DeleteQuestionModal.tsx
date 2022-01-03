import { animated, useTransition } from 'react-spring';
import React, { useEffect, useState } from 'react';
import { deleteQuestionFile } from 'api/FetchData/evaluations/Evaluations';
import ResultActionWithResponse from '../../common/ResultActionWithResponse';
import { QuestionClass } from './QuestionClass';
import { RichTextEditorComponent, HtmlEditor, Inject, Toolbar, QuickToolbar, Image, Link, IToolbarItems, QuickToolbarSettingsModel } from '@syncfusion/ej2-react-richtexteditor';

const image: (string | IToolbarItems)[] = ['Replace', 'Align', 'Caption', 'Remove', 'InsertLink', 'OpenImageLink', '-',
  'EditImageLink', 'RemoveImageLink', 'Display', 'AltText', 'Dimension',
  {
    tooltipText: 'Rotate Left',
    template: '<button class="e-tbar-btn e-btn" id="roatateLeft"><span class="e-btn-icon e-icons e-rotate-left"></span>'
  },
  {
    tooltipText: 'Rotate Right',
    template: '<button class="e-tbar-btn e-btn" id="roatateRight"><span class="e-btn-icon e-icons e-rotate-right"></span>'
  }];

const quickToolbarSettings: QuickToolbarSettingsModel = {
  image: image
}

const DeleteQuestionModal = ({ update, state, closeModal, question, session }: any) => {

  const questionManager = new QuestionClass();
  //Funciones y variables de comportamiento global

  //Variables y Componentes de Funcion
  const [animation, setAnimation] = useState(false);
  useEffect(() => {
    setAnimation(state)
  }, [state])
  const transition = useTransition(animation, {
    from: { x: 0, y: -800, opacity: 0 },
    enter: { x: 0, y: 0, opacity: 1 },
    leave: { x: 0, y: 800, opacity: 0 }
  })

  //
  const closeAnimatedModal = async () => {
    setAnimation(false);
    await questionManager.delay(300);
    closeModal();
    update();
  }

  //Variables y Funciones de Respuesta
  const [response, setResponse] = useState(0);
  const [finish, setFinish] = useState(false);
  const [waitingResponse, setWaitingResponse] = useState(false);
  const [result, setResult] = useState("");
  const closeAdvice = () => { setWaitingResponse(false) }
  const resetAdvice = () => { setFinish(false) }

  return (
    <>
      <ResultActionWithResponse closeModal={closeAdvice} state={waitingResponse} response={response} loading={finish} message={result} reset={resetAdvice} />
      {state ?
        <div>
          <div className="fixed inset-0 z-30 flex items-center justify-center bg-black bg-opacity-50">
            {
              transition((style, item) =>
                item ?
                  <animated.div style={style} className="z-30 w-10/12 max-h-5/6 rounded-md bg-white overflow-y-auto overflow-x-hidden">
                    {/*Titulo del modal*/}
                    < div className="text-lg font-medium leading-6 text-white flex bg-red-400 p-2 rounded-t-md" >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-white font-bold">Eliminar Pregunta</span>
                    </div >
                    {/*Contenido del Modal*/}
                    < div className="mt-2" >
                      <div className="text-base text-gray-700 flex flex-col px-4">
                        <form className="p-4">

                          <div className='p-2 flex'>
                            <span>Esta seguro que desea <span className='font-bold'>eliminar</span> la pregunta:</span>
                          </div>
                          <div>
                            <div dangerouslySetInnerHTML={{ __html: question.title }} />
                          </div>

                          <div className="mt-4 flex flex-row-reverse m-5">
                            <div
                              className="inline-flex cursor-pointer mx-1 justify-center px-4 py-2 text-sm font-medium text-black border border-gray-700 rounded-md hover:bg-gray-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                              onClick={() => {
                                closeAnimatedModal();
                              }}
                            >
                              Cancelar
                            </div>

                            <div
                              className="inline-flex mx-1 justify-center px-4 py-2 text-sm font-medium text-white bg-red-500 border border-transparent rounded-md hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 cursor-pointer"
                              onClick={async () => {
                                setWaitingResponse(true);
                                try {
                                  const resp = await deleteQuestionFile(question.id, session?.accessToken)
                                  setResponse(resp.status);
                                  setResult("Operación realizada con éxito")
                                  setFinish(true);

                                  closeAnimatedModal();

                                } catch (error: any) {
                                  if (error.response) {
                                    /*
                                     * The request was made and the server responded with a
                                     * status code that falls out of the range of 2xx
                                     */
                                    //console.log(error.response.data);
                                    //console.log(error.response.status);
                                    //console.log(error.response.headers);
                                    setResponse(error.response.status);
                                    setResult("Ocurrio un error, verifique los datos");
                                    setFinish(true);
                                  } else if (error.request) {
                                    /*
                                     * The request was made but no response was received, `error.request`
                                     * is an instance of XMLHttpRequest in the browser and an instance
                                     * of http.ClientRequest in Node.js
                                     */
                                    //console.log(error.request);
                                    setResponse(500);
                                    setResult("Ocurrio un error con el Servidor, intentelo mas tarde");
                                    setFinish(true);
                                  } else {
                                    // Something happened in setting up the request and triggered an Error
                                    //console.log('Error', error.message);
                                    setResponse(500);
                                    setResult("Ocurrio un error con el Servidor, intentelo mas tarde");
                                    setFinish(true);
                                  }
                                }


                              }}
                            >
                              Eliminar
                            </div>
                          </div>
                        </form>
                      </div>
                    </div >
                  </animated.div >
                  : ''
              )
            }
          </div >
        </div > : null
      }
    </>
  )
}

export default DeleteQuestionModal
