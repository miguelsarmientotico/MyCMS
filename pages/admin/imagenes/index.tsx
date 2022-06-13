import React from 'react';
import MainMenu from '../../../components/layouts/menus/mainMenu';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';
import { BreadcrumbImagenes, HeaderHr, HeaderTitle, InteractivoBreadcrumb } from 'components/elements/breadcrumb/Breadcrumb';
import { getBreadCrum } from 'api/FetchData/rest/FilesFetch';
import { getLevelById, getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { PlusIcon } from '@heroicons/react/outline';
import ImagenesTitle from 'components/admin/imagenes/ImagenesTitle';
import { LevelList } from 'components/admin/imagenes/LevelList';
import { ImageList } from 'components/admin/imagenes/ImageList';

const TEST_ID = 6;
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
      const getBreadP = getBreadCrum(TEST_ID, 1, session.accessToken);
      //  const getLevelP = getMainLevelData(session.accessToken);
      const getLevelP = getLevelById(TEST_ID, session.accessToken);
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
      <div className='mx-8 mt-4'>
        <ImagenesTitle title='Imagenes' onClick={() => { }} />
        <div className='my-2 mb-3'>
          {level.id != TEST_ID && <CustomButtonBack />}
          <BreadcrumbImagenes breadcrumb={breadcrumb} />
        </div>

      </div>

      <div className='overflow-y-auto h-full'>
        <div className='flex flex-wrap px-3 mx-3'>
          <LevelList levels={level.levels} />
          <ImageList images={level.images} />
        </div>

      </div></>
  );
}

ImagenesManager.key = 4;
ImagenesManager.layout = MainMenu;

export default ImagenesManager;
