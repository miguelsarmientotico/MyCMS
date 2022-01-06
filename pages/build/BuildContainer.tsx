import React, { useEffect, useRef, useState } from 'react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { getSession, useSession } from 'next-auth/client';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getLevelById, getMainLevelData, mainLevel } from '../../api/FetchData/rest/LevelsFetch'
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_SHARE_POINT, TIPO_SISTEMA_EVALUACION, TIPO_TROUBLESHOOTING } from 'types/FolderTypes';
import { getFilesById } from 'api/FetchData/rest/FilesFetch';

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
  const session = await getSession(context);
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
        destination: '/login',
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
