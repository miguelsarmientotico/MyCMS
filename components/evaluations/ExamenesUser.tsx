import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/client'
import axios from 'axios';
import { useRouter } from 'next/router';
import Link from 'next/link';



export const ExamenesUser = () => {

  const [session, loading] = useSession();
  const [quiz, setQuiz] = useState<any[]>([]);
  const [typeQuiz, setTypeQuiz] = useState<any[]>([]);
  const Router = useRouter();
  
  const requestExamen = async (token: any) => {
    const res = await axios.get(process.env.apiURL + "/exam/getAll", {
      headers: {
        'Authorization': "Bearer " + token
      }
    });
    const resPayload = await res.data;
    try {
      const arrayQuiz = resPayload.data;
      setQuiz(arrayQuiz);
    } catch (err) {
      console.log(err);
    }
  }
  const requestTypeQuiz = async (token: any) => {
    const res = await axios.get(process.env.apiURL + "/typeExam/getAll", {
      headers: {
        'Authorization': "Bearer " + token
      }
    });
    const resPayload = await res.data;
    try {
      const arrayQuizType = resPayload.data;
      setTypeQuiz(arrayQuizType);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (!session && !loading) {
      Router.push('/login');
    }
    if (session) {
      requestExamen(session.accessToken);
      requestTypeQuiz(session.accessToken);
    }
  }, [session, loading])

  return (
    <div>
      <div className="flex flex-col">
        <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
            <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-5/12"
                    >
                      Examen
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12"
                    >
                      Fechas
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/12"
                    >
                      Tipo
                    </th>
                    <th scope="col" className="relative px-6 py-3 w-2/12">
                      <span className="sr-only">Acciones</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {quiz && quiz.map((quizItem) => (

                    <tr key={quizItem.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{quizItem.title}</div>
                            <div className="text-sm text-gray-500">Dificultad: </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">Inicio: {quizItem.begind_date}</div>
                        <div className="text-sm text-gray-500">Fin: {quizItem.end_date}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {
                          typeQuiz && typeQuiz.map((typeQuizItem) => {
                            if (typeQuizItem.id == quizItem.exam_type_id) {
                              return (<>{typeQuizItem.title}</>)
                            }
                          })
                        }
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link href={{
                          pathname: '/evaluacion/TestWork',
                          query: { idExam: quizItem.id }
                        }}>
                          {

                            (Date.now() > Date.parse(quizItem.begind_date) && Date.now() <  Date.parse(quizItem.end_date)) ?
                              (
                                <button className="text-indigo-600 hover:text-indigo-900">
                                  Resolver
                                </button>
                              )
                              :
                              (
                                <button className="disabled:text-gray-300 disabled:opacity-50 " disabled>
                                  Resolver
                                </button>
                              )
                          }
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
