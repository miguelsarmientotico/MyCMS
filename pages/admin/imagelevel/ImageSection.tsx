import React from 'react';
import MainMenu from '../../../components/layouts/menus/mainMenu';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';
import { getBreadCrum } from 'api/FetchData/rest/FilesFetch';
import { getLevelById, getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import { ImageLevels } from 'components/admin/imagenes/ImageLevels';
import { LEVEL_ROOT_ID } from 'types/Constantes';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const queryID = context.query.id;

  const getPropsData = async (session: any) => {
    let breadcrumb;
    let level;
    if (queryID) {
      const getBreadP = getBreadCrum(queryID, 1, session.accessToken);
      const getLevelP = getLevelById(queryID, session.accessToken);
      const [getBread, getLevel] = await Promise.all([getBreadP, getLevelP]);
      breadcrumb = getBread.data.data;
      level = getLevel.data.data[0];
    }
    else {
      const getBreadP = getBreadCrum(LEVEL_ROOT_ID, 1, session.accessToken);
      //  const getLevelP = getMainLevelData(session.accessToken);
      const getLevelP = getLevelById(LEVEL_ROOT_ID, session.accessToken);
      const [getBread, getLevel] = await Promise.all([getBreadP, getLevelP]);
      breadcrumb = getBread.data.data;
      level = getLevel.data.data[0];
    }


    return {
      props: {
        breadcrumb,
        level
      }
    }
  }


  if (session) {
    let pathname = context.resolvedUrl;
    if (hasPermissionRole(pathname, session.rol)) {
      return getPropsData(session);
    } else {
      return redirectError403();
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

const ImagenesManager = ({ breadcrumb, level }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  return (
    <>

      <ImageLevels levelData={level} breadcrumb={breadcrumb} />

    </>
  );
}

ImagenesManager.key = 4;
ImagenesManager.layout = MainMenu;

export default ImagenesManager;
