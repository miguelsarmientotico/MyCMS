import React, { useState } from 'react';
// layout for page
import MainMenu from 'components/layouts/menus/mainMenu';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import useCustomSession from 'hooks/useCustomSession';

import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getMapsByProcedure } from 'api/FetchData/procedures/MapService';
import TableMapPfd from 'components/procedures/mapsPfd/tableMap';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { HeaderTitleBread } from 'components/elements/breadcrumb/Breadcrumb';
import { getBreadCrum } from 'api/FetchData/rest/FilesFetch';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const procedure_id = context.query.procedure;
  const file_id = context.query.file;


  if (session && procedure_id) {
    const getBread = getBreadCrum(file_id, 2, session.accessToken);
    const getMaps = getMapsByProcedure(procedure_id, session.accessToken);

    const [requestBread, res] = await Promise.all([getBread, getMaps]);

    const breadcrumb = requestBread.data;


    const data = res.data;
    return {
      props: {
        maps: data.data,
        breadcrumb: breadcrumb.data,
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
const RegisterProcedure = ({ maps, breadcrumb }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const [breadcrumbFile, setBreadcrumbFile] = useState<any>(breadcrumb);
  const { session, router } = useCustomSession('login')
  return (
    <>
      <div>
        <HeaderTitleBread title={"Planos Interactivos PFD's"} breadcrumbFile={breadcrumbFile} />
      </div>
      <div className='overflow-y-auto h-full'>  
        <TableMapPfd maps={maps} />
      </div>
    </>
  );
}
RegisterProcedure.key = 15;
RegisterProcedure.layout = MainMenu;

export default RegisterProcedure;
