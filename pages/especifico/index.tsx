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
import { ChevronLeftIcon } from '@heroicons/react/solid';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session && queryID) {
    const getLevelBy = getLevelById(queryID, session.accessToken); 
    const getMainLevel =  getMainLevelData(session.accessToken);
    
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
        destination: '/login',
        permanent: false,
      },
    }
  }
}

const responsive = {
  superLargeDesktop: {
    // the naming can be any, depends on you.
    breakpoint: { max: 4000, min: 3000 },
    items: 5,
  },
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 4,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 1,
  },
}


const Especifico: React.FunctionComponent = ({ levelData, origin, dataLevelsMain}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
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
      <SidebarNav session={session} origin={origen} />
      <main>
        <div className="static w-full h-screen">
          <div className="relative w-full h-4/5">
            <div className='absolute top-0 w-full z-50'><TopBanner dataLevelsMain={dataLevelsMain}/></div>
            <div className='absolute w-full z-10 md:top-32 2xl:top-96 top-32 flex'>
              <p className="px-2 py-4 text-5xl font-semibold m-auto text-center text-white bg-black rounded-lg bg-opacity-40">
                {data?.name}<br></br>
                {data?.description}
              </p>
            </div>
            <div className='absolute w-full md:top-64 2xl:top-540 top-56 flex'>
              <Carousel responsive={responsive} className="z-10 w-8/12 m-auto h-full px-8 py-2 bg-white border-2 shadow-2xl lg:p-4 border-gray-50 rounded-xl bg-opacity-90">
                {
                  data?.levels.map((elem: any) => {
                    return (
                      <div className="flex flex-col mx-px my-4 rounded-lg shadow-2xl lg:w-72 bg-colorbottom1 xl:h-96 lg:h-72 w-44 h-32">
                        <div className="relative flex items-center justify-center flex-1 w-full h-full">
                          {
                            elem.images.length > 0 ?
                              (<Image src={elem.images[0].url} alt="Logo" layout="fill" objectFit="cover" />) :
                              (<Image src="/banner/banner-3.jpg" alt="Logo" layout="fill" objectFit="cover" />)
                          }
                        </div>
                        <div className="flex flex-col items-center justify-center flex-1 w-full h-full">
                          <div className="flex items-center justify-center h-1/2 ">
                            <p className="text-xs font-semibold text-center text-white uppercase lg:text-xl">
                              {elem.name}
                            </p>
                          </div>
                          <div className="flex items-center justify-center px-4 py-2 h-1/2">
                            <Link href={{
                              pathname: '/general',
                              query: { id: elem.id }
                            }}>
                              <button className="px-2 py-1 text-sm font-medium text-black bg-white rounded-full lg:px-8 lg:py-4">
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
        <section className="container w-full h-full md:mt-60 xl:mt-52 2xl:mt-72 mt-64 px-0 py-8 mx-auto bg-white bg-opacity-80">
          <div className="flex flex-col justify-between max-h-full min-h-full">
            <div className="flex items-center justify-between py-4 -mt-44">

              <div className="flex flex-row items-center justify-around flex-1 w-full h-full overflow-x-auto ">

              </div>
            </div>
            <div className="w-full h-auto p-3 rounded-lg bg-e-200 bg-opacity-40 space-y-2">
              <p className="px-3 font-sans text-3xl font-bold text-center text-yellow-500 uppercase"> Información General</p>
            </div>
            <Bullets files={data?.files} ></Bullets>
          </div>
        </section>
        <Footer ></Footer>
      </main >
    </div >
  )
}


(Especifico as PageWithLayoutType).layout = MainLayout;

export default Especifico;
