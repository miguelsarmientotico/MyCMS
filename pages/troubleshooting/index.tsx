import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { useRouter } from 'next/router'; import { getSession, useSession } from "next-auth/client"
import Footer from 'components/Footer';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getAllTroubleShooting } from 'api/FetchData/rest/TroubleShooting';
import TopBanner from 'components/TopBanner';
import { TroubleShooting } from 'types/TroubleShootingType';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);
  if (session) {
    try {
      const resLevel = await getAllTroubleShooting(session.accessToken);
      const payloadLevel = await resLevel.data;
      const data = payloadLevel.data;
      return { props: { data, session } }
    } catch (error) {
      return {
        redirect: {
          destination: '/login',
          permanent: false,
        },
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



const Troubleshooting: React.FunctionComponent = ({ data }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [session, loading] = useSession();
  const [trouble, setTrouble] = useState<TroubleShooting[]>(data);

  useEffect(() => {
    if (!session) {
      if (!loading) {
        router.push('/login');
      }
    }
  }, [loading])

  if (typeof window !== "undefined" && loading) return null;

  return (
    <div>
      <Head>
        <title>Main</title>
        <meta name="description" content="TrobuleShooting" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">

        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">

          <TopBanner />
          <section className="container flex-1 h-0 px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow min-h-full space-y-3">
              <div className="flex ">
                <button className="w-auto px-3 bg-white border-2 border-black rounded-lg bg-opacity-70" onClick={() => { router.back() }}>
                  <div className="flex items-center">
                    <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-black" />
                    <p className="text-black">Atras</p>
                  </div>
                </button>
              </div>
              <div>
                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                  <p className="px-3 text-base font-semibold text-green-500">
                    <span><i className="pi pi-home" />HOME</span>
                    <span><i className="pi pi-chevron-right" />{'Troubleshooting'}</span>
                  </p>
                  <p className="px-3 font-sans text-3xl font-bold text-green-600">{'Troubleshooting'} </p>
                </div>

                <div className="flex-1">
                  <div className="shadow overflow-hidden border border-gray-200 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-5/12" >
                            Evento
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12" >
                            Operador
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12" >
                            Fecha
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {
                          trouble?.map((item: TroubleShooting) => {
                            return (
                              <tr className="cursor-pointer" onClick={() => {

                              }}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-gray-700"> {item.event}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap  text-gray-500">
                                  <div className=" text-gray-900">{item.operators}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap  text-gray-500">
                                  <div className=" text-gray-900">{(new Date(item.date)).toDateString()}</div>
                                </td>
                              </tr>
                            )
                          })
                        }
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

            </div>
          </section>
          <Footer />
        </div>
      </main>

    </div>
  )
}

(Troubleshooting as PageWithLayoutType).layout = MainLayout;

export default Troubleshooting;

