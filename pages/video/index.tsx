import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import TopBanner from 'components/TopBanner';
import axios from 'axios';
import Footer from 'components/Footer';
import ReactPlayer from 'react-player';
import { getSession, useSession } from 'next-auth/client';
import { getBreadCrumByFileID, getFilesById } from 'api/FetchData/rest/FilesFetch';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getSession(context);
  if (session) {
    try {
      const res = await getFilesById(queryID, session.accessToken);
      const data = await res.data;
      const dataFile = data.data[0];

      const response = await getBreadCrumByFileID(queryID, session.accessToken);
      const bread = await response.data;
      return {
        props: { session, dataFile, origin: { from: 2, id: queryID }, breadcrum: bread.data }
      }
    } catch (error) {
      return {
        redirect: {
          destination: '/main',
          permanent: false,
        },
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

const Detail: React.FunctionComponent = ({ dataFile, origin, breadcrum }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  return (
    <div>
      <Head>
        <title>Antapaccay - Video</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">
        {/* body */}
        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">
          {/* Header Menu */}
          <TopBanner />
          {/* Seccion Intemedia */}
          {/* Seccion Final */}
          <Footer />
        </div>
      </main>
    </div>
  )
}

(Detail as PageWithLayoutType).layout = MainLayout;

export default Detail;
