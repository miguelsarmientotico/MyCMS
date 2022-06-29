import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getLevelById, getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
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
        origin: { from: 1, id: queryID }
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

const General: React.FunctionComponent = ({ levelData, origin, dataLevelsMain }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { router, session } = useCustomSession('login');
  const [data, setData] = useState<LevelEstructure>(levelData)
  const [reload, setReload] = useState(false);
  const setReloadAtChange = () => {
    setReload(!reload);
  };

  useEffect(() => {
    setData(levelData);
    setReloadAtChange();
  }, [levelData])


  return (
    <div>
      <Head>
        <title>Area</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {/* <SidebarNav session={session} origin={origin} reload={reload} /> */}
      <div style={{height:"90vh"}}>
        <div className='relative w-full h-full'>
          <div className='absolute top-0 w-full  z-50'>
            <TopBanner dataLevelsMain={dataLevelsMain} />
            
            <div className="invisible md:visible flex absolute w-12 h-8 left-3 top-11/12 z-1000">
                <button className="w-auto px-3 bg-white border-2 border-black rounded-lg bg-opacity-70" onClick={() => { router.back() }}>
                  <div className="flex items-center">
                    <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-black" />
                    <p className="text-black">Atras</p>
                  </div>
                </button>
              </div>
          </div>
        

          <div className='absolute w-full  top-4/12 flex'>
            <p className="px-2 py-4 z-10 text-4xl md:text-5xl font-semibold m-auto text-center text-white bg-black rounded-lg bg-opacity-40">
              {data?.name}<br></br>
              {data?.description}
            </p>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            autoplay={{ delay: 30000 }}
            slidesPerView={1}
            spaceBetween={10}
            loop={true}
            pagination={{ clickable: true }}
            navigation
            className='absolute h-full w-full z-0'
          >
            {
              data?.images.map((elem: any, index: any) => {
                return (
                  <SwiperSlide>
                    <div className="w-full h-full">
                      {
                        elem.url ? (
                          <Image src={elem.url} layout="fill"   objectFit="cover"  />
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
      <div className="container flex flex-col justify-between max-h-full min-h-full  mx-auto">
        <div className="w-full h-auto p-3 rounded-lg bg-e-200 bg-opacity-40 space-y-2">
          <p className="px-3 font-sans text-2xl md:text-3xl font-bold text-center text-goldf-green-light uppercase"> Información General</p>
        </div>
        <Bullets files={data?.files} ></Bullets>
      </div>
      <div className='mt-10'>
      <Footer />
      </div>
    </div>
  )
}


(General as PageWithLayoutType).layout = MainLayout;

export default General;
