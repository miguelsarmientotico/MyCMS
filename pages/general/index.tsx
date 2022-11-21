import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import axios from 'axios';
import Link from 'next/link';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import { getSession, useSession } from 'next-auth/client';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getLevelById } from 'api/FetchData/rest/LevelsFetch';
import { LevelEstructure } from 'types/UsefullTypes';
import Bullets from 'components/files/Bullets';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getSession(context);
  if (session && queryID) {
    const res = await getLevelById(queryID, session.accessToken);
    const data = await res.data;
    return {
      props: {
        levelData: data.data[0],
        session,
        origin: { from: 1, id: queryID },
      },
    };
  } else {
    return {
      redirect: {
        destination: "/login",
        permanent: false,
      },
    };
  }
};

const General: React.FunctionComponent = ({
  levelData,
  origin,
}: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [session, loading] = useSession();
  const [data, setData] = useState<LevelEstructure>(levelData);
  const [reload, setReload] = useState(false);
  const setReloadAtChange = () => {
    setReload(!reload);
  };

  useEffect(() => {
    if (!session) {
      if (!loading) {
        router.push("/login");
      }
    }
    setData(levelData);
    setReloadAtChange();
  }, [loading, session, levelData]);

  if (typeof window !== "undefined" && loading) return null;
  return (
    <div>
      <Head>
        <title>Antapaccay - {data.name}</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className='h-screen'>
        <div className="static w-full h-4/5">
          <div className="relative w-full h-full">
            <div className='absolute top-0 w-full z-50'><TopBanner />
            <div className="flex mt-4 ml-8">
              <button className="w-auto px-3 bg-white border-2 border-black rounded-lg bg-opacity-70" onClick={() => { router.back() }}>
                <div className="flex items-center">
                  <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-black" />
                  <p className="text-black">Atras</p>
                </div>
              </button>
            </div>
            </div>
            <div className='absolute w-full z-50 md:top-32 2xl:top-96 top-32 flex'>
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
        <section className="container w-full h-full px-0 py-8 mx-auto bg-white bg-opacity-80">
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
  );
};

(General as PageWithLayoutType).layout = MainLayout;

export default General;
