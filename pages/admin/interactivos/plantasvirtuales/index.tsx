import React, { useState } from 'react';
// layout for page
import MainMenu from 'components/layouts/menus/mainMenu';
import TableProcedure from 'components/procedures/tableProcedure';

import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getSession } from 'next-auth/react';
import useCustomSession from 'hooks/useCustomSession';

import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getProceduresByFile } from 'api/FetchData/procedures/ProceduresService';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { HeaderTitleBread } from 'components/elements/breadcrumb/Breadcrumb';
import { getBreadCrum } from 'api/FetchData/rest/FilesFetch';
import { getPlantsByFile } from 'api/FetchData/plantasvirtuales/PlantaVirtualService';
import TablePlant from 'components/plantasvirtuales/tablePlant';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const file_id = context.query.file;

  if (session && file_id) {

    const getPlants = getPlantsByFile(file_id, session.accessToken);
    const getBread = getBreadCrum(file_id, 2, session.accessToken);
    const [res, requestBread] = await Promise.all([getPlants, getBread]);

    const breadcrumb = requestBread.data;
    const data = res.data;
    
    return {
      props: {
        procedures: data.data,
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
const PlantasVirtuales  = ({ procedures, breadcrumb}: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  const [breadcrumbFile, setBreadcrumbFile] = useState<any>(breadcrumb);
  const { session, router } = useCustomSession('login')
  return (
    <>
      <div>
      <HeaderTitleBread title={'Plantas Virtuales'} breadcrumbFile={breadcrumbFile} />
      </div> 
      <div className='overflow-y-auto h-full'> 
      <TablePlant plants={procedures} />
      </div>
    </>
  );
}
PlantasVirtuales.key = 5;
PlantasVirtuales.layout = MainMenu;

export default PlantasVirtuales;
