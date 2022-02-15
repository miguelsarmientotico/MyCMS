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
import { Attachment, TroubleShooting } from 'types/TroubleShootingType';
import { Dialog } from 'primereact/dialog';
import Image from 'next/image'
import Reporte from 'components/troubleshooting/Reporte';

const getDate = (date: any) => {
  if (date) {
    const ndate = new Date(date);
    const dia = ndate.getDate();
    const mes = ndate.getMonth() + 1;
    const year = ndate.getFullYear();
    const hour = ndate.toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true })
    const fecha = (dia > 10 ? dia : `0${dia}`) + "-" + (mes > 10 ? mes : `0${mes}`) + "-" + year + " | " + hour;
    return fecha;
  }
}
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
  const [detailView, setDetailView] = useState(false);
  const [focusTrouble, setFocusTrouble] = useState<TroubleShooting>();
  const [multimedia, setMultimedia] = useState<string | null>(null);
  const [viewMultimedia, setViewMultimedia] = useState(false)

  useEffect(() => {
    if (!session) {
      if (!loading) {
        router.push('/login');
      }
    }
  }, [loading])

  if (typeof window !== "undefined" && loading) return null;

  const textHtml = (text:any) => {
    text = text?.replaceAll('\\n', '<br>');
    text = text?.replaceAll('\n', '<br>')
    return text;
  }
  return (
    <div>
      <Head>
        <title>Troubleshooting</title>
        <meta name="description" content="TrobuleShooting" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">
        <Dialog
          header={<><div className='text-xl font-bold'>Visualización de Imagen Relacionada</div></>}
          visible={viewMultimedia}
          onHide={() => { setViewMultimedia(false) }}
          breakpoints={{ '960px': '75vw', '640px': '100vw' }}
          style={{ width: '50vw', "background-color": '#dddddd' }}>
          <div className=' flex items-center justify-center'>
            <div className='relative w-96 h-96'>
              <Image src={multimedia + ""} loader={() => multimedia + ""} layout='fill' />
            </div>
          </div>
        </Dialog>
        <Dialog
          header={<><div className='text-xl font-bold'>Detalle de TroubleShooting</div></>}
          footer={<Reporte data={focusTrouble} />}
          visible={detailView}
          onHide={() => { setDetailView(false) }}
          breakpoints={{ '960px': '75vw', '640px': '100vw' }}
          style={{ width: '50vw', "background-color": '#dddddd' }}>

          <div>
            <div className='p-4 space-y-0 space-y-3' >
              <div><span className='font-semibold text-lg'>Evento: </span> <span>{focusTrouble?.event}</span></div>
              <div><span className='font-semibold text-lg'>Fecha: </span> <span>{getDate(new Date(focusTrouble?.date + ""))}</span></div>
              <div><span className='font-semibold text-lg'>Super Intendente: </span> <span>{focusTrouble?.superintendent}</span></div>
              <div><span className='font-semibold text-lg'>Supervisor: </span> <span>{focusTrouble?.supervisor}</span></div>
              <div><span className='font-semibold text-lg'>Operador: </span> <span>{focusTrouble?.operators}</span></div>
              <div><span className='font-semibold text-lg'>Tiempo de Parada: </span> <span>{focusTrouble?.downtime}</span></div>
              <div><span className='font-semibold text-lg'>Causa: </span> <span dangerouslySetInnerHTML={{ __html: "<br>" + textHtml(focusTrouble?.attributed_cause) }} /></div>
              <div><span className='font-semibold text-lg'>Detalle: </span> <span dangerouslySetInnerHTML={{ __html: "<br>" + textHtml(focusTrouble?.details) }} /></div>
              <div><span className='font-semibold text-lg'>Acciones Tomadas: </span>  <span dangerouslySetInnerHTML={{ __html: "<br>" + textHtml(focusTrouble?.take_actions) }} /></div>
              <div><span className='font-semibold text-lg'>Resultados: </span> <span dangerouslySetInnerHTML={{ __html: "<br>" + textHtml(focusTrouble?.results) }} /></div>
              <div><span className='font-semibold text-lg'>Equipos Involucrados: </span>
                {
                  focusTrouble?.equipment ?
                    <>
                      <span className='text-gray-900 font-semibold'>{focusTrouble?.equipment?.name} </span>
                      <span className='text-gray-600 font-medium'>{focusTrouble?.equipment?.name_english} </span>
                      <span className='text-blue-600 font-bold'>{`(${focusTrouble?.equipment?.code})`}</span>
                    </> :
                    <span>Sin equipos relacionados</span>
                }
              </div>
              <div className='flex flex-wrap'>
                {
                  focusTrouble?.attachments.map((att: Attachment, index: number) => {
                    return (
                      <button className='p-2 text-white bg-green-500 mx-2 rounded-md'
                        onClick={() => {
                          setMultimedia(att.url)
                          setViewMultimedia(true);
                        }}>
                        Archivo Adjunto {index + 1}
                      </button>
                    )
                  })
                }
              </div>
            </div>
          </div>

        </Dialog>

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
                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-30 space-y-2">
                  <p className="px-3 text-base font-semibold text-ant-blue-500">
                    <span><i className="pi pi-home" /> Inicio</span>
                    <span><i className="pi pi-chevron-right" />{'Troubleshooting'}</span>
                  </p>
                  <p className="px-3 font-sans text-3xl font-bold text-ant-blue-600">{'Troubleshooting'} </p>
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
                                setFocusTrouble(item);
                                setDetailView(true)
                              }}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-gray-700"> {item.event}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap  text-gray-500">
                                  <div className=" text-gray-900">{item.operators}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap  text-gray-500">
                                  <div className=" text-gray-900">{getDate(new Date(item.date))}</div>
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

