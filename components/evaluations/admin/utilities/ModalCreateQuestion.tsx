import { Dialog, Transition, Menu, RadioGroup, Listbox } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import OptionQuestion from './OptionQuestion';
import axios from 'axios';
import { useSession } from 'next-auth/client';
import AlertModalInfo from './AlertModalInfo';
const levelQuestion = [
  { name: 'Básico', value: 1 },
  { name: 'Intermedio', value: 2 },
  { name: 'Avanzado', value: 3 },
]
let initialValue = "Loading...";

const ModalCreateQuestion = ({ isOpen, closeModal, typeOfModal, idFileCurrent, idQuestionCurrent, setUpdateList }: any) => {
  const [session, loading] = useSession();
  const [editorRef, setEditorRef] = useState("");
  const [valueText, setValueText] = useState(initialValue ?? "");

  const [selected, setSelected] = useState(levelQuestion[0])

  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");

  const [stateOptionA, setStateOptionA] = useState(true);
  const [stateOptionB, setStateOptionB] = useState(true);
  const [stateOptionC, setStateOptionC] = useState(true);
  const [stateOptionD, setStateOptionD] = useState(true);

  const [correctResp, setCorrectResp] = useState(0);

  const HanlderInsertQuestion = async () => {
    if (typeOfModal) {
      try {
        const resp = await axios.post(process.env.apiURL + "/question/create", {
          title: valueText,
          file_id: idFileCurrent,
          question_level_id: selected.value,
          options: [
            {
              title: optionA,
              answer: correctResp == 1 ? 1 : 0
            },
            {
              title: optionB,
              answer: correctResp == 2 ? 1 : 0
            },
            {
              title: optionC,
              answer: correctResp == 3 ? 1 : 0
            },
            {
              title: optionD,
              answer: correctResp == 4 ? 1 : 0
            }
          ]
        }, {
          headers: {
            'Authorization': "Bearer " + session?.accessToken
          }
        });
        const payload = await resp.data;
        if (payload) {
          setUpdateList();
          closeModal();
          clearParams();
        }
        setInfoModal(payload.message);
      } catch (err: any) {
        setInfoModal(err.response.data.message);
      }
    } else {
      try {
        const resp = await axios.put(process.env.apiURL + "/question/update/" + idQuestionCurrent, {
          title: valueText,
          file_id: idFileCurrent,
          question_level_id: selected.value,
          options: [
            {
              title: optionA,
              answer: correctResp == 1 ? 1 : 0
            },
            {
              title: optionB,
              answer: correctResp == 2 ? 1 : 0
            },
            {
              title: optionC,
              answer: correctResp == 3 ? 1 : 0
            },
            {
              title: optionD,
              answer: correctResp == 4 ? 1 : 0
            }
          ]
        }, {
          headers: {
            'Authorization': "Bearer " + session?.accessToken
          }
        });
        const payload = await resp.data;
        if (payload) {
          setUpdateList();
          closeModal();
          clearParams();
        }
        setInfoModal(payload.message);
      } catch (err: any) {
        setInfoModal(err.response.data.message);
      }
    }
  }

  const clearParams = () => {
    setOptionA("");
    setOptionB("");
    setOptionC("");
    setOptionD("");
    setSelected(levelQuestion[0]);
    setValueText("");
  }

  const requestDataQuestion = async () => {

    try {
      const resp = await axios.get(process.env.apiURL + "/question/getEspecific/" + idQuestionCurrent, {
        headers: {
          'Authorization': "Bearer " + session?.accessToken
        }
      });
      const payload = await resp.data;
      console.log(payload);
      setValueText(payload.data.title)
      let questionLvl = levelQuestion.find((element) => element.value == payload.data.question_level_id)
      console.log(questionLvl);
      setSelected(questionLvl ?? levelQuestion[0]);
      setOptionA(payload.data.options[0].title)
      setOptionB(payload.data.options[1].title)
      setOptionC(payload.data.options[2].title)
      setOptionD(payload.data.options[3].title)


    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    if (!typeOfModal && idQuestionCurrent != 0) {
      requestDataQuestion();
    }
  }, [idQuestionCurrent])

  //Modal de Cofirmacion
  const [modalInfo, setModalInfo] = useState(false);
  const [info, setInfo] = useState("");

  const openModalInfo = () => {
    setModalInfo(true);
  }
  const closeModalInfo = () => {
    setModalInfo(false);

  }

  const setInfoModal = (information: any) => {
    setInfo(information)
    openModalInfo();
  }

  return (
    <div>
      {
        modalInfo ? (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50">
            <div className="z-50 w-auto bg-coloroff h-auto p-5 transition-all rounded-sm">
              {/*Titulo*/}
              <div className="text-lg font-medium leading-6 text-white flex bg-colorcardactivate1 bg-opacity-70 p-2 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-white">Mensaje del Sistema</span>
              </div>
              {/*PDF Viewer*/}
              <div className="mt-2">
                <div className="text-sm text-gray-500 flex flex-col">
                  <div>{info} </div>
                </div>
              </div>
              <div className="mt-4 flex flex-row-reverse">
                <button
                  type="button"
                  className="inline-flex mx-1 justify-center px-4 py-2 text-sm font-medium text-white bg-green-300 border border-transparent rounded-md hover:bg-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
                  onClick={() => {
                    closeModalInfo();
                  }}
                >
                  Aceptar
                </button>
              </div>
            </div>
          </div>
        ) : (
          <></>
        )
      }
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-10 overflow-y-auto bg-black bg-opacity-50"
          onClose={() => { }}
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
              <div className="inline-block w-full max-w-3xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-lg min-h-full">
                <Dialog.Title
                  as="h3"
                  className="text-2xl font-bold leading-6 text-black py-2"
                >
                  {typeOfModal ? "Añadir Nueva" : "Editar"} Pregunta
                </Dialog.Title>
                <div className="mt-2">
                  <Editor
                    onInit={(evt, editor) => setEditorRef(editor + "")}
                    initialValue={initialValue}
                    init={{
                      height: 200,
                      menubar: false,
                      plugins: [
                        'advlist autolink lists link image charmap print preview anchor',
                        'searchreplace visualblocks code fullscreen',
                        'insertdatetime media table paste code'
                      ],
                      toolbar: 'undo redo | formatselect | ' +
                        'bold italic backcolor | alignleft aligncenter ' +
                        'alignright alignjustify | bullist numlist outdent indent | ' +
                        'removeformat | help',
                      content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
                      max_height: 300
                    }}
                    value={valueText}
                    onEditorChange={(newValue, editor) => setValueText(newValue)}
                  />
                  <div>
                    <form>
                      <div className="w-72 fixed top-16">
                      </div>
                      <div className="mt-5 ml-28">
                      </div>
                      <div className="rounded-lg">
                        <div>Seleccionar Nivel:</div>
                        <Listbox value={selected} onChange={setSelected}>
                          <div className="relative mt-1">
                            <Listbox.Button className="relative w-1/3 py-2 pl-3 pr-10 text-left bg-white rounded-lg shadow-md cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-opacity-75 focus-visible:ring-white focus-visible:ring-offset-orange-300 focus-visible:ring-offset-2 focus-visible:border-indigo-500 sm:text-sm">
                              <span className="block truncate">{selected.name}</span>
                              <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="#6B7280">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                                </svg>
                              </span>
                            </Listbox.Button>
                            <Transition
                              as={Fragment}
                              leave="transition ease-in duration-100"
                              leaveFrom="opacity-100"
                              leaveTo="opacity-0"
                            >
                              <Listbox.Options className="absolute w-1/3 py-1 mt-1 overflow-auto text-base bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm z-20">
                                {levelQuestion.map((person, personIdx) => (
                                  <Listbox.Option
                                    key={personIdx}
                                    className={({ active }) =>
                                      `${active ? 'text-gray-700 bg-yellow-100' : 'text-gray-900'} cursor-default select-none relative py-2 pl-10 pr-4`
                                    }
                                    value={person}
                                  >
                                    {({ selected, active }) => (
                                      <>
                                        <span
                                          className={`${selected ? 'font-medium' : 'font-normal'
                                            } block truncate`}
                                        >
                                          {person.name}
                                        </span>
                                        {selected ? (
                                          <span
                                            className={`${active ? 'text-gray-700' : 'text-gray-700'} absolute inset-y-0 left-0 flex items-center pl-3`}
                                          >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                          </span>
                                        ) : null}
                                      </>
                                    )}
                                  </Listbox.Option>
                                ))}
                              </Listbox.Options>
                            </Transition>
                          </div>
                        </Listbox>
                        <div className="w-full px-4 py-16 space-y-2">
                          <div className="w-full mx-auto space-y-2.5">
                            <OptionQuestion option={optionA} setOption={setOptionA} index={1} stateOption={stateOptionA} setStateOption={setStateOptionA} correct={correctResp} setCorrect={setCorrectResp} />
                            <OptionQuestion option={optionB} setOption={setOptionB} index={2} stateOption={stateOptionB} setStateOption={setStateOptionB} correct={correctResp} setCorrect={setCorrectResp} />
                            <OptionQuestion option={optionC} setOption={setOptionC} index={3} stateOption={stateOptionC} setStateOption={setStateOptionC} correct={correctResp} setCorrect={setCorrectResp} />
                            <OptionQuestion option={optionD} setOption={setOptionD} index={4} stateOption={stateOptionD} setStateOption={setStateOptionD} correct={correctResp} setCorrect={setCorrectResp} />
                            {//<OptionQuestion option={optionE} setOption={setOptionE} index={5} stateOption={stateOptionE} setStateOption={setStateOptionE}/>
                            }
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="mt-4 flex flex-row-reverse">
                  <button
                    type="button"
                    className="inline-flex justify-center px-4 py-2 text-sm font-medium text-blue-900 bg-blue-100 border border-transparent rounded-md hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 mx-1"
                    onClick={() => {
                      closeModal();
                      clearParams();
                    }}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    className="inline-flex justify-center px-4 py-2 text-sm font-medium text-blue-900 bg-blue-100 border border-transparent rounded-md hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 mx-1"
                    onClick={() => {
                      HanlderInsertQuestion();
                    }}
                  >
                    Guardar
                  </button>

                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </div>
  )
}

export default ModalCreateQuestion
