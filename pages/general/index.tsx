import React, { useState, useEffect } from "react";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import { ChevronLeftIcon } from "@heroicons/react/solid";
import PageWithLayoutType from "../../types/pageWithLayout";
import MainLayout from "../../layouts/mainLayout";
import axios from "axios";
import Link from "next/link";
import TopBanner from "components/TopBanner";
import Footer from "components/Footer";
import { getSession, useSession } from "next-auth/client";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { getLevelById } from "api/FetchData/rest/LevelsFetch";
import { LevelEstructure } from "types/UsefullTypes";

import Bullets from "components/files/Bullets";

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
        <link rel="icon" href="/favicMainn.ico" />
      </Head>
      <main>
        {/* body */}
        <div className="flex flex-col justify-end flex-1 h-auto bg-white">
          {/* Header Menu */}
          <div
            className="flex flex-col h-auto bg-center bg-no-repeat bg-cover"
            style={{
              backgroundImage: `url(${data.images.length > 0 && data.images[0].url
                })`,
            }}
          >
            <TopBanner></TopBanner>
            <div className="flex mt-4 ml-8">
              <button
                className="w-auto px-3 bg-white border-2 border-black rounded-lg bg-opacity-70"
                onClick={() => {
                  router.back();
                }}
              >
                <div className="flex items-center">
                  <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-black" />
                  <p className="text-black">Atras</p>
                </div>
              </button>
            </div>
            <div className="flex items-center justify-center h-full">
              <p className="w-1/2 py-56 text-4xl font-semibold text-center text-white uppercase">
                {data.name} <br></br>
                {data.description}
              </p>
            </div>
          </div>
          {/* Seccion Intemedia */}
          <section className="container h-full px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow max-h-full min-h-full space-y-3">
              <div className="w-full h-auto p-3 bg-blue-200 rounded-lg bg-opacity-30 space-y-2">
                <p className="px-3 font-sans text-3xl font-bold text-center text-yellow-500 uppercase">
                  {" "}
                  Información General
                </p>
              </div>
              <Bullets files={data?.files} />
            </div>
          </section>
          {/* Seccion Final */}
          <Footer></Footer>
        </div>
      </main>
    </div>
  );
};

(General as PageWithLayoutType).layout = MainLayout;

export default General;
