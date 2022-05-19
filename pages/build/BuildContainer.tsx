import React, { useEffect, useRef, useState } from 'react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getFilesById } from 'api/FetchData/rest/FilesFetch';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';

const getSpecificDataById = async (id: any, type: any, token: any) => {
  if (type == 1) {
    const request = await getFilesById(id, token);
    const resp = await request.data;
    return resp.data[0];

  }
}


export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryType = context.query.type;
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session && queryID && queryType) {
    try {
      const toReturn = await getSpecificDataById(queryID, queryType, session.accessToken);
      return {
        props: {
          data: toReturn,
          session,
        }
      }
    } catch {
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
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

const BuildContainer: React.FunctionComponent = ({ data }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  console.log(data);
  return (
    <div>
      <iframe src={data.description} frameBorder="0" className='w-screen h-screen'>

      </iframe>
    </div>
  )
}


(BuildContainer as PageWithLayoutType).layout = MainLayout;
export default BuildContainer;
