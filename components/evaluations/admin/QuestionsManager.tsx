import axios from "axios";
import { useEffect, useState, Fragment } from "react";
import { LevelEstructure, FilesStructure, QuestionLiteStructure } from "../../../types/UsefullTypes";
import { useSession } from "next-auth/client";
import BreadCrum from "./utilities/BreadCrum";
import { Switch, Menu, Transition } from "@headlessui/react";
import RowItemQuestion from "./utilities/RowItemQuestion";
import RowItemNavigationFile from "./utilities/RowItemNavigationFile";
import RowItemNavigationLevel from "./utilities/RowItemNavigationLevel";
import ModalCreateQuestion from "./utilities/ModalCreateQuestion";
import AlertModalInfo from "./utilities/AlertModalInfo";

const QuestionsManager = () => {
  const [session, loading] = useSession();
  const [dataLevel, setDataLevel] = useState<LevelEstructure[]>([]);
  const [filesDataLevel, setFilesDataLevel] = useState<FilesStructure[]>([]);
  const [questionStructure, setQuestionStructure] = useState<QuestionLiteStructure[]>([]);

  const [updateList, setUpdateList] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(6);
  const [currentFile, setCurrentFile] = useState(0);
  const [toggleHideItems, setToggleHideItems] = useState(false);
  const [viewQuestions, setViewQuestions] = useState(false);
  const [current, setCurrent] = useState("");

  const requestDataLevel = async (token: any) => {
    const res = await axios.get(process.env.apiURL + "/levelEspecific/" + currentLevel, {
      headers: {
        'Authorization': "Bearer " + token
      }
    });
    const payloadLevelData = await res.data;
    try {
      setDataLevel(payloadLevelData.data[0].levels);
      setFilesDataLevel(payloadLevelData.data[0].files);
      setCurrent(payloadLevelData.data[0].name);
    } catch (err) {
      console.log(err)
    }
  }

  const requestQuestionFile = async (token: any) => {
    const res = await axios.get(process.env.apiURL + "/question/getByFileId/" + currentFile, {
      headers: {
        'Authorization': "Bearer " + token
      }
    });
    const payloadLevelData = await res.data;
    try {
      setQuestionStructure(payloadLevelData.data);
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    if (session && !viewQuestions) {
      requestDataLevel(session.accessToken);
    } else if (session && viewQuestions) {
      requestQuestionFile(session.accessToken)
    }
  }, [session, loading, currentLevel, currentFile, updateList])

  const handleSetLevel = (e: any) => {
    setCurrentLevel(e);
    setViewQuestions(false);
  }

  const handleSetFolder = (id: any, name: any, e: any) => {
    e.stopPropagation();
    setViewQuestions(true);
    setCurrentFile(id);
    setCurrent(name);
  }

  const changeContainerQuestionState = async (item: number, newState: number) => {
    const res = await axios.post(process.env.apiURL + "/updateFile/stateQuestion/" + item,
      {
        have_questions: newState
      }, {
      headers: {
        'Authorization': "Bearer " + session?.accessToken
      }
    });
    const payloadLevelData = await res.data;
    try {
      if (payloadLevelData) {
        update();
      }
    } catch (err) {
      console.log(err)
    }
  }

  const update = () => {
    setUpdateList(!updateList)
  }



  //Handlers for Modals (Register & Insert)
  const [isOpen, setIsOpen] = useState(false);
  const [typeModal, setTypeModal] = useState(true);
  const [idQuestionCurrent, setIdQuestionCurrent] = useState(0);

  const closeModal = () => {
    setIsOpen(false);
    setIdQuestionCurrent(0);
  }
  const openModal = () => {
    console.log(isOpen)
    setIsOpen(true);
  }


  return (
    <div className="mt-10">
      {
        //MODAL COMPONENT
      }
      <ModalCreateQuestion
        isOpen={isOpen}
        closeModal={closeModal}
        typeOfModal={typeModal}
        idFileCurrent={currentFile}
        idQuestionCurrent={idQuestionCurrent}
        update={updateList}
        setUpdateList={update}
      />
      <div className="font-bold text-2xl text-mainfontcolor">
        Gestor de Preguntas
      </div>
      <BreadCrum tipo={viewQuestions ? 2 : 1} id={viewQuestions ? currentFile : currentLevel} current={current} handleSetLevel={handleSetLevel} />
      <div className="border-2 rounded-lg shadow-lg bg-white mb-5">
        <div className="grid grid-flow-col justify-items-end m-4">
          <div className="justify-self-start">
            {
              viewQuestions ?
                (
                  <button className="bg-green-500 text-white flex px-2 py-1 rounded-md"
                    onClick={() => {
                      setTypeModal(true);
                      openModal();
                    }}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Añadir Pregunta
                  </button>
                ) : (
                  <button className="bg-green-500 text-white flex px-2 py-1 rounded-md opacity-50 cursor-not-allowed" disabled>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Añadir Pregunta
                  </button>
                )
            }
          </div>
          <div className="flex justify-center items-center">
            <span className="text-sm mr-2">Ver Documentos no evaluables</span>
            <Switch
              checked={toggleHideItems}
              onChange={setToggleHideItems}
              className={`${toggleHideItems ? 'bg-blue-600' : 'bg-gray-200'
                } relative inline-flex items-center h-6 rounded-full w-11`}
            >
              <span className="sr-only">Enable notifications</span>
              <span
                className={`${toggleHideItems ? 'translate-x-6' : 'translate-x-1'
                  } inline-block w-4 h-4 transform bg-white rounded-full`}
              />
            </Switch>
          </div>
        </div>

        {
          viewQuestions ?
            (
              <div>
                {
                  questionStructure?.map((singleQuestion: QuestionLiteStructure, index: number) => {
                    return (
                      <RowItemQuestion
                        question={singleQuestion}
                        position={index}
                        openModal={openModal}
                        setIdQuestionCurrent={setIdQuestionCurrent}
                        setTypeModal={setTypeModal}
                        typeModal={typeModal}
                        setUpdateList={update} />
                    )
                  })
                }
              </div>
            ) :
            (
              <div>
                {
                  dataLevel?.map((singleLevel: LevelEstructure) => {
                    return (
                      <RowItemNavigationLevel level={singleLevel} handleSetLevel={handleSetLevel} />
                    )
                  })
                }
                {
                  filesDataLevel.map((singleFiles: FilesStructure) => {
                    if ((singleFiles.have_questions || toggleHideItems) && (singleFiles.documentType == 1 || singleFiles.documentType == 0)) {
                      return (
                        <RowItemNavigationFile handleSetFolder={handleSetFolder} files={singleFiles} changeContainerQuestionState={changeContainerQuestionState} />
                      )
                    }

                  })
                }
              </div>
            )
        }
      </div>
    </div >
  )
}

export default QuestionsManager
