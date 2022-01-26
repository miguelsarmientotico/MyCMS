import Layout from 'components/evaluations/layouts/Layout';
import { useEffect, useState } from "react";
import { LevelEstructure, FilesStructure, QuestionLiteStructure, BreadcrumbStructure } from "../../../types/UsefullTypes";
import { getSession, useSession } from "next-auth/client";
import BreadCrum from 'components/evaluations/admin/utilities/questions/BreadCrum';
import { Switch } from "@headlessui/react";
import RowItemNavigationFile from 'components/evaluations/admin/utilities/questions/RowItemNavigationFile';
import RowItemNavigationLevel from 'components/evaluations/admin/utilities/questions/RowItemNavigationLevel';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getLevel, getBreadCrum } from 'api/FetchData/levelfile/LevelFilesService';
import { getQuestionInFile } from 'api/FetchData/evaluations/Evaluations';
import { useRouter } from 'next/router';
import CreateQuestionModal from 'components/evaluations/admin/utilities/questions/CreateQuestionModal';
import EditQuestionModal from 'components/evaluations/admin/utilities/questions/EditQuestionModal';
import DeleteQuestionModal from 'components/evaluations/admin/utilities/questions/DeleteQuestionModal';
import PageWithLayoutType from 'types/pageWithLayout';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const level = context.query.level;
  const file = context.query.file;
  const session = await getSession(context);
  if (level && session) {

    const resLevel = await getLevel(level, session?.accessToken);
    const resBread = await getBreadCrum(level, 1, session?.accessToken)
    const payloadLevel = await resLevel.data;
    const payloadBread = await resBread.data;

    const dataLevel: LevelEstructure = payloadLevel.data[0];
    const dataBread: BreadcrumbStructure[] = payloadBread.data;
    return { props: { dataLevel, dataBread, source: 0, session } }

  }
  else if (file && session) {
    const resFile = await getQuestionInFile(file, session?.accessToken);
    const resBread = await getBreadCrum(file, 2, session?.accessToken);

    const payloadBread = await resBread.data;
    const payloadFile = await resFile.data;

    const payloadFileQuestion: QuestionLiteStructure[] = payloadFile.data;
    const dataBread: BreadcrumbStructure[] = payloadBread.data;

    return { props: { payloadFileQuestion, dataBread, source: 1, session } }
  }
  else if (session) {
    const resLevel = await getLevel(6, session?.accessToken);
    const payloadLevel = await resLevel.data;
    const dataLevel: LevelEstructure = payloadLevel.data[0];
    return {
      props: {
        dataLevel, source: 2, session
      }
    }
  }
  else {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }
}

const QuestionManager = ({ dataLevel, payloadFileQuestion, dataBread, source }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const [session, loading] = useSession();
  const router = useRouter();

  const [toggleHide, settoggleHide] = useState(false);
  const [ldata, setLdata] = useState<LevelEstructure>(dataLevel);
  const [fquestion, setFquestion] = useState<QuestionLiteStructure[]>(payloadFileQuestion);
  const [breadcrum, setBreadcrum] = useState<BreadcrumbStructure[]>(dataBread);
  const [updateList, setUpdateList] = useState(false);

  useEffect(() => {
    setLdata(dataLevel);
    setFquestion(payloadFileQuestion);
    setBreadcrum(dataBread);
  }, [dataLevel, payloadFileQuestion])

  useEffect(() => {
    const updateData = async () => {
      if (source == 0) {
        const resp = await getLevel(router.query.level, session?.accessToken);
        const payload = await resp.data;
        setLdata(payload.data[0]);
      }
      if (source == 1) {
        const resp = await getQuestionInFile(router.query.file, session?.accessToken);
        const payload = await resp.data;
        setFquestion(payload.data);
      }
      if (source == 2) {
        const resp = await getLevel(6, session?.accessToken);
        const payload = await resp.data;
        setLdata(payload.data[0]);
      }
    }
    updateData();

  }, [updateList])

  const updateListView = () => {
    setUpdateList(!updateList);
  }

  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [focusQuestion, setFocusQuestion] = useState<QuestionLiteStructure>();


  return (
    <div className="mt-10 max-w-4xl mx-auto">
      {<CreateQuestionModal update={updateListView} state={addModal} closeModal={setAddModal} session={session} />}
      {<EditQuestionModal update={updateListView} state={editModal} closeModal={setEditModal} session={session} question={focusQuestion} />}
      {<DeleteQuestionModal update={updateListView} state={deleteModal} closeModal={setDeleteModal} session={session} question={focusQuestion} />}
      <div className="font-bold text-2xl text-mainfontcolor">
        Gestor de Preguntas
      </div>
      <BreadCrum breadCrum={breadcrum} current={ldata} />
      <div className="border-2 rounded-lg shadow-lg bg-white mb-5">
        <div className="grid grid-flow-col justify-items-end m-4">
          <div className="justify-self-start">
            {
              payloadFileQuestion ?
                (
                  <button className="bg-green-500 text-white flex px-2 py-1 rounded-md"
                    onClick={() => {
                      setAddModal(true)
                    }}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Añadir Pregunta
                  </button>
                ) : (
                  <button className="bg-green-500  text-white flex px-2 py-1 rounded-md opacity-50 cursor-not-allowed" disabled>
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
              checked={toggleHide}
              onChange={settoggleHide}
              className={`${toggleHide ? 'bg-blue-600' : 'bg-gray-200'
                } relative inline-flex items-center h-6 rounded-full w-11`}
            >
              <span className="sr-only">Enable notifications</span>
              <span
                className={`${toggleHide ? 'translate-x-6' : 'translate-x-1'
                  } inline-block w-4 h-4 transform bg-white rounded-full`}
              />
            </Switch>
          </div>
        </div>
        {
          source == 1 ?
            (
              <div>
                {
                  fquestion?.map((singleQuestion: QuestionLiteStructure, index: number) => {
                    return (
                      <div className='flex flex-row m-2 p-2 border border-gray-100 hover:shadow-md hover:border-gray-300 rounded-md'>
                        <div className='flex justify-center items-center font-semibold p-3 flex-col'>
                          <div className='hidden md:flex'>Pregunta</div><div>{index + 1}</div>
                        </div>
                        <div className='w-full'>
                          <div className="flex space-x-2">
                            <div className="px-3 text-xl font-semibold whitespace-nowrap">{singleQuestion.question_level.title}</div>
                            <div className='justify-end flex flex-row w-full space-x-2'>
                              <button className="flex flex-row rounded-md px-1 py-1 bg-green-500" type="button" onClick={() => {
                                setFocusQuestion(singleQuestion);
                                setEditModal(true);
                              }}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                <span className="text-white font-medium md:flex hidden">Editar</span>
                              </button>

                              <button className="flex flex-row rounded-md px-1 py-1 bg-red-500" onClick={() => {
                                setFocusQuestion(singleQuestion);
                                setDeleteModal(true);
                              }}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>

                          </div>
                          <div className='pl-3'>
                            <div dangerouslySetInnerHTML={{ __html: singleQuestion.title }} />
                          </div>
                        </div>
                      </div>
                    )
                  })
                }
              </div>
            ) :
            (
              <div>
                {
                  ldata?.levels.map((singleLevel: LevelEstructure) => {
                    return (
                      <RowItemNavigationLevel
                        level={singleLevel}
                        update={updateListView}
                      />
                    )
                  })
                }
                {
                  ldata?.files.map((singleFiles: FilesStructure) => {
                    if ((singleFiles.have_questions || toggleHide) && (singleFiles.documentType == 1 || singleFiles.documentType == 0)) {
                      return (
                        <RowItemNavigationFile
                          files={singleFiles}
                          update={updateListView}
                        />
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
(QuestionManager as PageWithLayoutType).layout = Layout;
export default QuestionManager
