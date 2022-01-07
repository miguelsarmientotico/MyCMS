import { animated, useTransition } from 'react-spring';
import React, { useEffect, useState } from 'react';
import { Option } from 'types/EvaluationType';
import { Editor } from '@tinymce/tinymce-react';
import Select from 'react-select';
import { InputText } from 'primereact/inputtext';
import { getQuestionByID, updateQuestionFile } from 'api/FetchData/evaluations/Evaluations';
import { useRouter } from 'next/router';
import ResultActionWithResponse from '../../common/ResultActionWithResponse';
import { QuestionClass } from './QuestionClass';
import { RichTextEditorComponent, HtmlEditor, Inject, Toolbar, QuickToolbar, Image, Link, IToolbarItems, QuickToolbarSettingsModel } from '@syncfusion/ej2-react-richtexteditor';

const levelQuestion = [
  { name: 'Básico', value: 1 },
  { name: 'Intermedio', value: 2 },
  { name: 'Avanzado', value: 3 },
]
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

//<-------------------------------------------------------------------------------------------------------------------------------------------------------------->
const EditQuestionModal = ({ update, state, closeModal, question, session }: any) => {
  const questionManager = new QuestionClass();
  //Funciones y variables de comportamiento global

  //Variables y Componentes de Funcion
  const [animation, setAnimation] = useState(false);

  const request = async () => {
    const resp = await getQuestionByID(question.id, session.accessToken);
    const payload = await resp.data;
    setOptions(payload.data.options)
    setSelect(levelQuestion.filter(ql => ql.value == question.question_level_id)[0]);
    setValueText(question.title);
  }


  useEffect(() => {
    setAnimation(state)
    if (state && question) {
      request();
    }
  }, [state])
  const transition = useTransition(animation, {
    from: { x: 0, y: -800, opacity: 0 },
    enter: { x: 0, y: 0, opacity: 1 },
    leave: { x: 0, y: 800, opacity: 0 }
  })

  //Variables de Ingreso de Datos
  const [options, setOptions] = useState<Option[]>();
  const [valueText, setValueText] = useState<string>('');
  const [select, setSelect] = useState<any>();
  const [richText, setRichText] = useState<any>();


  //Funciones de actualizacion y cambios de datos
  const addOption = () => {
    questionManager.agregarItem(options, setOptions, { id: questionManager.getRandomNumber(), title: '', answer: 0 })
  }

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
                  <animated.div style={style} className="z-30 w-11/12 h-5/6 rounded-md bg-white overflow-auto overflow-x-hidden">
                    {/*Titulo del modal*/}
                    < div className="text-lg font-medium leading-6 text-white flex bg-colorbottom1 p-2 rounded-t-md" >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-white font-bold">Editar Pregunta</span>
                    </div >
                    {/*Contenido del Modal*/}
                    < div className="mt-2" >
                      <div className="text-base text-gray-700 flex flex-col px-4">
                        <form className="p-4">
                          <div>
                            <RichTextEditorComponent id="imageRTE"
                              ref={(richtexteditor) => { setRichText(richtexteditor) }}
                              quickToolbarSettings={quickToolbarSettings}
                              value={question.title}
                              onChange={(value: any) => {
                                setValueText(value.value)
                              }}
                              insertImageSettings={{ saveFormat: 'Base64' }}
                              change={(value: any) => {
                                setValueText(value.value)
                              }}

                            >
                              <Inject services={[HtmlEditor, Toolbar, Image, Link, QuickToolbar]} />
                            </RichTextEditorComponent>
                          </div>

                          <div className="rounded-lg mt-4">
                            <div className="w-6/12">
                              <Select
                                className="z-20"
                                value={select}
                                defaultValue={levelQuestion.filter(ql => ql.value == question.question_level_id)[0]}
                                options={levelQuestion}
                                onChange={(option) => setSelect(option)}
                                getOptionLabel={(option) => option.name}
                                getOptionValue={(option) => option.name}
                                placeholder="Seleccione el nivel de la Pregunta"
                                noOptionsMessage={() => (<div> No se encontraro resultados </div>)} />
                            </div>
                          </div>
                          <div className="w-full py-8">
                            <div className="w-full mx-auto space-y-6">

                              {
                                options?.map((option: Option, index: number) => {
                                  return (
                                    <div className="flex flex-row">
                                      <div className="grid place-content-center px-3 bg-gray-100 rounded-lg">
                                        <input type="radio" name="resCorrect" id={`opcion${option.id}`} className="appearance-none"
                                          value={option.id}
                                          onChange={(e) => { questionManager.changeCorrectOption(options, setOptions, e.target.value) }}
                                          checked={option.answer == 1 ? true : false}
                                        />
                                        <label htmlFor={`opcion${option.id}`} className=" rounded-full">
                                          <i className="pi pi-check p-2 text-white" />
                                        </label>
                                      </div>

                                      <div className="w-full">
                                        <span className="p-float-label">
                                          <InputText
                                            id={`input${option.id}`}
                                            className="w-full"
                                            value={option.title}
                                            onChange={(e) => { questionManager.changeItemType(options, setOptions, { ...option, title: e.target.value }) }}
                                          />
                                          <label htmlFor={`input${option.id}`}>{`Opción ${index + 1}`}</label>
                                        </span>
                                      </div>
                                      <div className={`ml-2 disabled:opacity-50 ${options.length > 1 ? '' : 'opacity-50'}`}
                                        onClick={() => {
                                          if (options.length > 1)
                                            questionManager.deleteItem(options, setOptions, option)
                                        }}
                                      >
                                        <i className="pi pi-ban p-2 bg-red-500 text-white rounded-full transform transition duration-150 hover:scale-105"></i>
                                      </div>
                                    </div>
                                  )
                                })
                              }

                            </div>
                            <div className="flex flex-row-reverse">
                              <div className="p-1 bg-green-500 text-white rounded m-2 cursor-pointer"
                                onClick={() => {
                                  addOption()
                                }}>
                                Añadir Opción
                              </div>
                            </div>
                          </div>


                          <div className="mt-4 flex flex-row-reverse m-5">
                            <div
                              className="inline-flex cursor-pointer mx-1 justify-center px-4 py-2 text-sm font-medium text-white bg-red-300 border border-transparent rounded-md hover:bg-red-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                              onClick={() => {
                                closeAnimatedModal();
                              }}
                            >
                              Cancelar
                            </div>

                            <div
                              className="inline-flex mx-1 justify-center px-4 py-2 text-sm font-medium text-white bg-green-500 border border-transparent rounded-md hover:bg-green-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 cursor-pointer"
                              onClick={async () => {
                                setWaitingResponse(true);
                                try {
                                  const resp = await updateQuestionFile(question.id,
                                    {
                                      title: valueText,
                                      file_id: question.file_id,
                                      question_level_id: select?.value,
                                      options: options
                                    },
                                    session?.accessToken
                                  )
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
                              Editar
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

export default EditQuestionModal
