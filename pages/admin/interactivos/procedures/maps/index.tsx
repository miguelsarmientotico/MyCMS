import React, { useState } from 'react';
// layout for page
import MainMenu from 'components/layouts/menus/mainMenu';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import useCustomSession from 'hooks/useCustomSession';

import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getMapsByProcedure } from 'api/FetchData/procedures/MapService';
import TableMap from 'components/procedures/maps/tableMap';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { HeaderTitleBread, HeaderTitleBreadInteractivo } from 'components/elements/breadcrumb/Breadcrumb';
import { getBreadCrum } from 'api/FetchData/rest/FilesFetch';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';
import { getBreadcrumbProcedure } from 'api/FetchData/breadcrumb/BreadcrumbService';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const procedure_id = context.query.procedure;
  const file_id = context.query.file;

  const getPropsData = async (session: any) => {
    const getBread = getBreadcrumbProcedure(procedure_id, session.accessToken);
    const getMaps = getMapsByProcedure(procedure_id, session.accessToken);

    const [breadcrumb, res] = await Promise.all([getBread, getMaps]);
    
    const data = res.data;
    return {
      props: {
        maps: data.data,
        breadcrumb,
      }
    }
  }

  if (session && procedure_id) {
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
const RegisterProcedure = ({ maps, breadcrumb }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const [breadcrumbFile, setBreadcrumbFile] = useState<any>(breadcrumb);
  const { session, router } = useCustomSession('login')
  return (
    <>
      <div>
        <HeaderTitleBreadInteractivo title={'Planos Interactivos'} breadcrumb={breadcrumbFile} />
      </div>
      <div className='overflow-y-auto h-full'> 
        <TableMap maps={maps} />
      </div>
    </>
  );
}
RegisterProcedure.key = 15;
RegisterProcedure.layout = MainMenu;

export default RegisterProcedure;
