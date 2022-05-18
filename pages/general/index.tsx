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
      <SidebarNav session={session} origin={origin} reload={reload} />
      <main>
        <div className="static w-full" style={{height:"80vh"}}>
          <div className="relative w-full h-full">
            <div className='absolute top-0 w-full z-50'><TopBanner dataLevelsMain={dataLevelsMain}/></div>
            <div className='absolute w-full z-10 md:top-32 2xl:top-96 top-32 flex'>
              <p className="px-2 py-4 text-5xl font-semibold m-auto text-center text-white bg-black rounded-lg bg-opacity-40">
                {data?.name}<br></br>
                {data?.description}
              </p>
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
        <section className="container w-full h-full  px-0 py-4 mx-auto bg-white bg-opacity-80" style={{marginTop:""}}>
          <div className="flex flex-col justify-between max-h-full min-h-full">
            <div className="w-full h-auto p-3 rounded-lg bg-e-200 bg-opacity-40 space-y-2">
              <p className="px-3 font-sans text-3xl font-bold text-center text-yellow-500 uppercase"> Información General</p>
            </div>
            <Bullets files={data?.files} ></Bullets>
          </div>
        </section>
        <Footer ></Footer>
      </main >
     
    </div>
  )
}


(General as PageWithLayoutType).layout = MainLayout;

export default General;
