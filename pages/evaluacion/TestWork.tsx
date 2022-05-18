
import { Disclosure } from '@headlessui/react';
import { MenuIcon, XIcon } from '@heroicons/react/outline';
import router, { useRouter } from 'next/router';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link'
import LayoutUser from 'components/evaluations/layouts/LayoutUser';
import PageWithLayoutType from 'types/pageWithLayout';
import { Toast } from 'primereact/toast';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { EXAM_CHECK_DATE_ERROR, EXAM_TYPE_AREA, PAGE_HOME_USER } from 'types/Constantes';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { getExamQuestions, saveQuestionExamRpta } from 'api/FetchData/evaluations/ExamSolveService';
import ErrorExamCheckModal from 'components/evaluations/ErrorExamCheckModal';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';


type ExamDetails = {
  id: number,
  title: string,
  begind_date: string,
  end_date: string,
  state: number,
  exam_type_id: number,
}
type ExamType = {
  id: number,
  title: string
}

type Options = {
  id: number,
  title: string
}

type ResultUser = {
  id: number,
  answer: string,
  question: string,
  option: string,
  exam_result_id: number,
  question_id: number,
  option_id: number
}

type Question = {
  id: number,
  title: string,
  file_id: number,
  options: Options[],
  result_user: ResultUser
}

const typeQuiz: ExamType[] =
  [
    {
      id: 1,
      title: "Área",
    },
    {
      id: 2,
      title: "General",
    }
  ]

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  let reqId = context.query.idExam;

  if (session) {
    const resExamen = await getExamQuestions(reqId, session?.accessToken);
    const dataPayloadExamen = resExamen.data;
    console.log(dataPayloadExamen);
    let exam = {
      id: dataPayloadExamen.data[0].id,
      title: dataPayloadExamen.data[0].title,
      begind_date: dataPayloadExamen.data[0].begind_date,
      end_date: dataPayloadExamen.data[0].end_date,
      state: dataPayloadExamen.data[0].state,
      exam_type_id: dataPayloadExamen.data[0].exam_type_id
    };
    let questions = dataPayloadExamen.data[0].questions;

    return {
      props: {
        exam: exam,
        questions: questions,
      }
    }
  }
  else {
    return {
       redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}
const TestWork = ({ exam, questions }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession("/login");
  const toast = useRef<any>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [question, setQuestion] = useState<Question[]>(questions);
  const [detailsExam, setDetailsExam] = useState<ExamDetails>(exam);
  const [selectResp, setSelectResp] = useState<any>("");
  const [loading, setLoading] = useState<any>(false);
  const [errorModal, setErrorModal] = useState<any>(false);
  const errorToast = (message: any = "Ocurrio un error") => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  }

  const errorResponse = (errorMessage: any) => {
    setLoading(false)
    if (errorMessage == EXAM_CHECK_DATE_ERROR) {
      setErrorModal(true);
    } else {
      errorToast(errorMessage);
    }
  }


  useEffect(() => {
    try {
      if (question) {
        let current = 0;
        question.map((item: Question) => {
          console.log(item.result_user);
          if (item.result_user) {
            current = current + 1;
          }
        })
        setCurrentQuestion(current);
      }
    } catch (err) {
      console.log(currentQuestion);
      console.log(err);
    }
  }, [question]);

  const answerQuestionHandler = async (e: any) => {
    e.preventDefault();
    try {
      let questionExamRpta = {
        exam_id: detailsExam?.id,
        user_id: session?.id,
        question_id: question[currentQuestion]?.id,
        option_id: selectResp
      };
      setLoading(true);
      const res = await saveQuestionExamRpta(questionExamRpta, session?.accessToken)
      setLoading(false);
      if (res) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectResp("")
      }
    } catch (err) {
      setLoading(false);
      errorResponse(err);
    }
  }
  const areaTitulo = (question: any, exam_type: any) => {
    if (exam_type == EXAM_TYPE_AREA) {
      return question?.file?.name;
    } else {
      return question?.file?.level?.name;
    }
  }
  const handleOptionSelected = (e: any) => {
    setSelectResp(e.target.value);
  }


  const closeModalErrorCheckDate = () =>{
    setErrorModal(false);
    router.push(PAGE_HOME_USER);
  }
  return (
    <div>
      <ErrorExamCheckModal visible={errorModal} close={closeModalErrorCheckDate} />
      <Toast ref={toast} />
      <CustomSpinner state={loading}></CustomSpinner>
      <div className="flex mx-0 max-w-8xl sm:mx-6 xl:mx-72 justify-center items-center text-2xl font-bold text-mainfontcolor">
        <p>{detailsExam?.title}</p>
      </div>

      {
        (question && question?.length != 0) ?
          (
            (currentQuestion >= question?.length) ?
              (
                <div className="mx-auto max-w-4xl  border-2 shadow-lg p-4 mt-2">
                  <div className="text-xl font-bold">
                    Finalizaste el Examen
                  </div>
                  <Link href="/evaluacion/EvaluacionExamenes">
                    <button className="m-5 p-2 rounded-md  flex items-center">

                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
                      </svg>
                      Volver
                    </button>
                  </Link>

                </div>
              ) :
              (
                <div className="mx-auto max-w-6xl mb-24">
                  <div className="grid md:grid-cols-5 gap-4 mt-3">
                    { /** Informacion de la Pregunta Actual */}
                    <div className="col-span-5 md:col-span-1 border-2 shadow-lg text-center">
                      <div>
                        <h2 className="text-xl tracking-wider font-semibold border-b-2 p-3 m-3">Examen {
                          typeQuiz.map((tipos: ExamType) => {
                            if (tipos.id == detailsExam?.exam_type_id) {
                              return tipos.title;
                            }
                          })
                        }</h2>
                      </div>
                      <div>
                        <h2 className="text-lg tracking-wider font-medium md:p-3 md:m-3 text-gray-400">Preguntas:</h2>
                      </div>
                      <div className="flex justify-center text-center">
                        <h2 className="text-md tracking-wider font-medium mb-2 md:p-2 md:m-2 rounded-lg">
                          {currentQuestion + 1} / {question?.length}
                        </h2>
                      </div>
                    </div>

                    {/** Cuerpo de la Pregunta (Enunciado y Alternativas) */}
                    <div className="col-span-5 md:col-span-4 border-2 col-span-5 shadow-lg p-9 grid grid-flow-row">
                      <div className="flex items-center">
                        <span className="tracking-wide text-md text-white rounded-lg bg-colorbottom1 p-2 ">
                          PREGUNTA N° {currentQuestion + 1}
                        </span>
                        <span className="ml-6 font-semibold ">
                          {typeQuiz.map((tipos: ExamType) => {
                            if (tipos.id == detailsExam?.exam_type_id) {
                              return tipos.title;
                            }
                          })}:
                        </span>
                        <span className="ml-6 font-medium">
                          {areaTitulo(question[currentQuestion], detailsExam?.exam_type_id)}
                        </span>
                      </div>
                      <div className="text-md mt-6 font-semibold">
                        <span dangerouslySetInnerHTML={{ __html: question[currentQuestion]?.title }} />
                      </div>
                      <div className="mt-6">
                        <form className="flex flex-col" onSubmit={(e) => answerQuestionHandler(e)}>
                          {
                            question[currentQuestion]?.options.map((singleOption: Options) => {
                              return (
                                <div className="flex items-center mt-2">
                                  <input type="radio" name={"option_id" + question[currentQuestion]?.id} checked={selectResp == singleOption.id ? true : false} id={singleOption.title} className="w-4 h-4" value={singleOption.id} onChange={handleOptionSelected} />
                                  <label htmlFor={singleOption.title} className="ml-2 font-medium">{singleOption.title}</label>
                                </div>
                              )
                            })
                          }
                          <div className="flex justify-end">
                            <button className="m-5 p-2 rounded-md  flex items-center"><span>Siguiente</span>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                              </svg>
                            </button>
                          </div>
                        </form>
                      </div>
                      <div>

                      </div>

                    </div>
                  </div>

                </div>
              )
          ) :
          (
            <div>

            </div>
          )

      }

    </div>


  )
}
TestWork.layout = LayoutUser;
export default TestWork
