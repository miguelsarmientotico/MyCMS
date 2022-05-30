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
import { EnumInteractivoType } from 'types/interactivo/InteractivoProcedure';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';


export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const file_id = context.query.file;

  const getPropsData = async(session:any)=>{
    const getProcedures = getProceduresByFile(file_id, session.accessToken);
    const getBread = getBreadCrum(file_id, 2, session.accessToken);
    const [res, requestBread] = await Promise.all([getProcedures, getBread]);

    const breadcrumb = requestBread.data;
    const data = res.data;
    return {
      props: {
        procedures: data.data,
        breadcrumb: breadcrumb.data,
      }
    }
  }
  if (session && file_id) {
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
const RegisterProcedure = ({ procedures, breadcrumb }: InferGetServerSidePropsType<typeof getServerSideProps>) => {

  const [breadcrumbFile, setBreadcrumbFile] = useState<any>(breadcrumb);
  const { session, router } = useCustomSession('login')

  const getTypeInteractivo = () => {
    let type = router.query.type;
    if (type == EnumInteractivoType.PFD) {
      return EnumInteractivoType.PFD;
    }
    else {
      return EnumInteractivoType.PIDS
    }
  }

  let typeInteractivo = getTypeInteractivo();
  
  return (
    <>
      <div>
        <HeaderTitleBread title={'Procedimientos Interactivos'} breadcrumbFile={breadcrumbFile} />
      </div>
      <div className='overflow-y-auto h-full'>
        <TableProcedure procedures={procedures}  typeInteractivo={typeInteractivo}/>
      </div>
    </>
  );
}
RegisterProcedure.key = 5;
RegisterProcedure.layout = MainMenu;

export default RegisterProcedure;
