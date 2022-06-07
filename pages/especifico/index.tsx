import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import Link from 'next/link';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import Carousel from 'react-multi-carousel'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getLevelById, getMainLevelData } from '../../api/FetchData/rest/LevelsFetch'
import { LevelEstructure } from 'types/UsefullTypes';
import SidebarNav from 'components/navigation/SidebarNav';
import Bullets from 'components/files/Bullets';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper';
import useCustomSession from 'hooks/useCustomSession';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { ChevronLeftIcon } from '@heroicons/react/outline';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session && queryID) {
    const getLevelBy = getLevelById(queryID, session.accessToken);
    const getMainLevel = getMainLevelData(session.accessToken);

    const [resById, resMain] = await Promise.all([getLevelBy, getMainLevel]);

    const data = resById.data;
    const dataLevelsMain = resMain.data.data[0];
    return {
      props: {
        levelData: data.data[0],
        dataLevelsMain,
        session,
        origin: { from: 0, id: queryID }
      }
    }
  } else {
    return {
      redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 2000 },
    items: 5,
  },
  desktop2: {
    breakpoint: { max: 2000, min: 1024 },
    items: 4,
  },
  desktop: {
    breakpoint: { max: 1024, min: 768 },
    items: 3,
  },
  tablet: {
    breakpoint: { max: 768, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
}


const Especifico: React.FunctionComponent = ({ levelData, origin, dataLevelsMain }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login');
  const [data, setData] = useState<LevelEstructure>(levelData)
  const [origen, setOrigen] = useState(origin);


  useEffect(() => {
    setData(levelData);
    setOrigen(origin)
  }, [levelData])

  return (

    <div>
      <Head>
        <title>Area</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {/* <SidebarNav session={session} origin={origen} /> */}
      <main>
        <div className="static w-full h-screen" style={{ minHeight: "25rem", maxHeight: "50rem" }}>
          <div className="relative w-full h-full">
            <div className='absolute top-0 w-full z-50'><TopBanner dataLevelsMain={dataLevelsMain} />

              <div className="invisible md:visible flex absolute w-12 h-8 left-3 top-11/12 z-1000">
                <button className="w-auto px-3 bg-white border-2 border-black rounded-lg bg-opacity-70" onClick={() => { router.back() }}>
                  <div className="flex items-center">
                    <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-black" />
                    <p className="text-black">Atras</p>
                  </div>
                </button>
              </div>
            </div>


            <div className='absolute w-full top-36 flex flex-col'>

              <p className="px-5 py-4 z-10  text-4xl md:text-5xl font-semibold m-auto text-center text-white bg-black rounded-lg bg-opacity-40">
                {data?.name}<br></br>
                {data?.description}
              </p>
              <div className='w-full flex mt-5'>
                <Carousel responsive={responsive} className="w-8/12 md:w-10/12 2xl:w-8/12 z-10 m-auto h-full px-8 py-2 bg-white border-2 shadow-2xl lg:p-4 border-gray-50 rounded-xl bg-opacity-90">
                  {
                    data?.levels.map((elem: any) => {
                      return (
                        <div className="flex flex-col mx-px my-4 rounded-lg shadow-2xl lg:w-64 bg-display-gray-solid xl:h-80 lg:h-72 w-44 h-64">
                          <div className="relative flex items-center justify-center flex-1 w-full h-full">
                            {
                              elem.images.length > 0 ?
                                (<Image src={elem.images[0].url} alt="Logo" layout="fill" objectFit="cover" />) :
                                (<Image src="/banner/banner-3.jpg" alt="Logo" layout="fill" objectFit="cover" />)
                            }
                          </div>

                          <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                            <div className="flex items-center justify-center h-1/2 ">
                              <p className="text-sm font-semibold text-center text-white uppercase lg:text-xl">
                                {elem.name}
                              </p>
                            </div>
                            <div className="flex items-center justify-center px-4 py-2 h-1/2">
                              <Link href={{
                                pathname: '/general',
                                query: { id: elem.id }
                              }}>
                                <button className="px-2 py-1 text-sm font-medium text-black bg-white rounded-full lg:px-4 lg:py-2">
                                  Entrar
                                </button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  }
                </Carousel>
              </div>

            </div>

            <div className="absolute top-0 w-full h-full z-0">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                autoplay={{ delay: 30000 }}
                slidesPerView={1}
                spaceBetween={10}
                loop={true}
                pagination={{ clickable: true }}
                navigation
                className='h-full relative'
              >
                {
                  data?.images.map((elem: any, index: any) => {
                    return (
                      <SwiperSlide>
                        <div className="w-full h-full">
                          {
                            elem.url ? (
                              <Image src={elem.url} layout="fill" />
                            ) : (
                              <Image src="/banner/Banner11.png}" layout="fill" />
                            )
                          }
                        </div>
                      </SwiperSlide>
                    )
                  })
                }
              </Swiper>
            </div>

          </div>
        </div>
        <div className="container flex flex-col justify-between max-h-full min-h-full mt-14 mx-auto ">
          <div className="w-full h-auto p-3 rounded-lg bg-e-200 bg-opacity-40 space-y-2">
            <p className="px-3 font-sans text-3xl font-bold text-center text-display-orange-solid uppercase"> Información General</p>
          </div>
          <Bullets files={data?.files} ></Bullets>
        </div>
        <div className='mt-10'>
          <Footer />
        </div>

      </main >
    </div >
  )






}


(Especifico as PageWithLayoutType).layout = MainLayout;

export default Especifico;
