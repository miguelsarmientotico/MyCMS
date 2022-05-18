import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA, TIPO_INTERACTIVO, TIPO_PFD, TIPO_PIDS, TIPO_SHARE_POINT, TIPO_SISTEMA_EVALUACION, TIPO_TROUBLESHOOTING } from 'types/FolderTypes';
import MainMenu from 'components/layouts/menus/mainMenu';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';

const folderTypes = [
  { name: "Carpeta Contendedora de Documentos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA },
  { name: "Carpeta Contendedora de Videos", id: TIPO_DOCUMENTO_CARPETA_CONTENEDORA },
  { name: "Caperta SharePoint", id: TIPO_SHARE_POINT },
  { name: "Carpeta Evaluaciones", id: TIPO_SISTEMA_EVALUACION },
  { name: "Carpeta Despiece Interactivo", id: TIPO_INTERACTIVO },
  { name: "Carpeta Plano PFD's", id: TIPO_PFD },
  { name: "Carpeta Plano PID's", id: TIPO_PIDS },
  { name: "Carpeta TroubleShooting", id: TIPO_TROUBLESHOOTING }
]
export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session) {
    return {
      props: { session }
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

const Equipos = ({ data, breadcrumb }: InferGetServerSidePropsType<typeof getServerSideProps>) => {




  return (
    <div className="bg-white dark:bg-dark-option-general">
      <div className='p-5 mx-5'>
        <div>
          <div className='text-3xl dark:text-white text-black font-bold'>Planos Interactivos</div>
          <div className='w-full h-1 dark:bg-white bg-gray-900'></div>
        </div>
      </div>
    </div>
  )
}


Equipos.layout = MainMenu;
Equipos.key = 15;
export default Equipos;
