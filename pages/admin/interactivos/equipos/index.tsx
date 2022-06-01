import React, { useEffect, useState } from 'react'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getEquiposInteractivos } from 'api/FetchData/rest/InteractivosFetch';
import { Equipments } from 'types/EquipmentType';
import MainMenu from 'components/layouts/menus/mainMenu';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import TableEquipment from 'components/admin/equipments/tableEquipment';
import { HeaderTitleBread, InteractivoBreadcrumb } from 'components/elements/breadcrumb/Breadcrumb';
import { getBreadCrum } from 'api/FetchData/rest/FilesFetch';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);

  const getPropsData = async (session: any) => {
    try {

      const getEquipos = getEquiposInteractivos(queryID, session.accessToken);
      const getBread = getBreadCrum(queryID, 2, session.accessToken);

      const [request, requestBread] = await Promise.all([getEquipos, getBread]);
      const response = request.data;
      const dataSend = response.data;

      const breadcrumb = requestBread.data;

      return {
        props: {
          data: dataSend,
          breadcrumb: breadcrumb.data,
          session,
          origin: 1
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

const Equipos = ({ data, breadcrumb }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login')
  const [equipmentsList, setEquipmentsList] = useState<Equipments[]>(data);
  const [breadcrumbFile, setBreadcrumbFile] = useState<any>(breadcrumb);


  useEffect(() => {
    setEquipmentsList(data);
    setBreadcrumbFile(breadcrumb)
  }, [data])


  return (
    <>
      <div>
        <HeaderTitleBread title={'Equipos'} breadcrumbFile={breadcrumbFile} />
      </div>
      <div className='overflow-y-auto h-full'>
        <TableEquipment equipments={equipmentsList}></TableEquipment>
      </div>
    </>
  )
}

Equipos.layout = MainMenu;
Equipos.key = 15;
export default Equipos
