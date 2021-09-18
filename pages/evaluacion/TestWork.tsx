import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { Disclosure } from '@headlessui/react';
import { MenuIcon, XIcon } from '@heroicons/react/outline';
import AdminTopBanner from 'components/AdminTopBanner';
import { useSession } from 'next-auth/client';
import { useRouter } from 'next/router';
import axios from 'axios';
import { useEffect, useState } from 'react';
import Link from 'next/link'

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

const TestWork: React.FunctionComponent = () => {
  const [session, loading] = useSession();
  const Router = useRouter();
  let reqId = Router.query.idExam;
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [question, setQuestion] = useState<Question[]>([]);
  const [detailsExam, setDetailsExam] = useState<ExamDetails>();
  const [selectResp, setSelectResp] = useState("");

  const requestSingleTestQuestion = async (token: any) => {
    const resExamen = await axios.get(process.env.apiURL + "/exam/getQuestions/" + reqId, {
      headers: {
        'Authorization': "Bearer " + token
      }
    });
    const dataPayloadExamen = await resExamen.data;
    console.log(dataPayloadExamen);
    try {
      setDetailsExam({
        id: dataPayloadExamen.data[0].id,
        title: dataPayloadExamen.data[0].title,
        begind_date: dataPayloadExamen.data[0].begind_date,
        end_date: dataPayloadExamen.data[0].end_date,
        state: dataPayloadExamen.data[0].state,
        exam_type_id: dataPayloadExamen.data[0].exam_type_id
      });
      setQuestion(dataPayloadExamen.data[0].questions);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (session) {
      requestSingleTestQuestion(session.accessToken);
    }
  }, [session, loading]);
  useEffect(() => {
    try {
      if (question) {
        let current=0;
        question.map((item: Question) => {
          console.log(item.result_user);
          if (item.result_user) {
            current = current +1;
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
      const res = await axios.post(process.env.apiURL + "/examResult/save", {
        exam_id: detailsExam?.id,
        user_id: session?.id,
        question_id: question[currentQuestion]?.id,
        option_id: selectResp
      }, {
        headers: {
          'Authorization': "Bearer " + session?.accessToken
        }
      });
      if (res) {
        setCurrentQuestion(currentQuestion + 1);
      }
    } catch (err) {
      console.log(err);
    }
  }

  const handleOptionSelected = (e: any) => {
    setSelectResp(e.target.value);
  }


  return (
    <div>
      <AdminTopBanner />
      <Disclosure as="nav" className="bg-black bg-opacity-50">
        {({ open }) => (
          <>
            <div className="max-w-8xl mx-72 sm:px-6 lg:px-8">
              <div className="relative flex items-stretch justify-between h-20">
                <div className="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start">
                  <div className="flex-shrink-0 flex items-center justify-center w-36">
                    {/**Display Solo Logo de acuerdo al tamaño de la pantalla */}
                    <img
                      className="block lg:hidden h-8 w-auto"
                      src="/img/logo2.png"
                      alt="Workflow"
                    />
                    {/**Display Logo y texto de acuerdo al tamaño de la pantalla */}
                    <img
                      className="hidden lg:block h-8 w-auto"
                      src="/img/logo2.png"
                      alt="Workflow"
                    />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </Disclosure>
      <div className="flex mx-0 max-w-8xl sm:mx-6 xl:mx-72 justify-center items-center text-2xl font-bold text-mainfontcolor">
        <p>{detailsExam?.title}</p>
      </div>

      {
        (question && question?.length != 0) ?
          (
            (currentQuestion >= question?.length) ?
              (
                <div className="mx-0 max-w-8xl sm:mx-6 xl:mx-72">
                  <div className="text-xl font-bold">
                    Finalizaste el Examen
                  </div>
                  <Link href="/evaluacion/EvaluacionManager">
                    <button className="m-5 p-2 rounded-md bg-var2-pantone-inco text-white flex items-center">
                      Volver
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
                      </svg>
                    </button>
                  </Link>

                </div>
              ) :
              (
                <div className="mx-0 max-w-8xl sm:mx-6 xl:mx-72">
                  <div className="grid grid-cols-6 gap-4 mt-3">
                    { /** Informacion de la Pregunta Actual */}
                    <div className="border-2 shadow-lg">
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
                        <h2 className="text-lg tracking-wider font-medium p-3 m-3 text-gray-400">Preguntas:</h2>
                      </div>
                      <div className="flex justify-center">
                        <h2 className="text-md tracking-wider font-medium p-2 m-2 text-white rounded-lg bg-var1-pantone-inco">
                          {currentQuestion + 1} / {question?.length}
                        </h2>
                      </div>
                    </div>

                    {/** Cuerpo de la Pregunta (Enunciado y Alternativas) */}
                    <div className="border-2 col-span-5 shadow-lg p-9 grid grid-flow-row">
                      <div className="flex items-center">
                        <span className="tracking-wide text-md rounded-lg bg-var2-pantone-inco p-2 text-white opacity-75">
                          PREGUNTA N° {currentQuestion + 1}
                        </span>
                        <span className="ml-6 font-semibold text-gray-500">
                          {typeQuiz.map((tipos: ExamType) => {
                            if (tipos.id == detailsExam?.exam_type_id) {
                              return tipos.title;
                            }
                          })}:
                        </span>
                        <span className="ml-6 font-medium text-gray-500">
                          {"Descripcion de Equipos"}
                        </span>
                      </div>
                      <div className="text-md mt-6 font-semibold">
                        {question[currentQuestion]?.title}
                      </div>
                      <div className="mt-6">
                        <form className="flex flex-col" onSubmit={(e) => answerQuestionHandler(e)}>
                          {
                            question[currentQuestion]?.options.map((singleOption: Options) => {
                              return (
                                <div className="flex items-center mt-2">
                                  <input type="radio" name={"option_id" + question[currentQuestion]?.id} id={singleOption.title} className="w-4 h-4" value={singleOption.id} onChange={handleOptionSelected} />
                                  <label htmlFor={singleOption.title} className="ml-2 font-medium">{singleOption.title}</label>
                                </div>
                              )
                            })
                          }
                          <div className="flex justify-end">
                            <button className="m-5 p-2 rounded-md bg-var2-pantone-inco text-white flex items-center"><span>Siguiente</span>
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
(TestWork as PageWithLayoutType).layout = MainLayout;
export default TestWork
