import React, { useEffect, useState } from 'react'
import PageWithLayoutType from '../../../../../types/pageWithLayout';
import Link from 'next/link'
import Image from 'next/image'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getEquipoInteractivoPartesById, getEquiposInteractivos } from 'api/FetchData/rest/InteractivosFetch';
import { Equipments } from 'types/EquipmentType';
import { Dialog } from 'primereact/dialog';
import { Accordion, AccordionTab } from 'primereact/accordion';
import ReactPlayer from 'react-player';
import MainMenu from 'components/layouts/menus/mainMenu';
import { useRouter } from 'next/router';
import { BreadcrumbStructure } from 'types/UsefullTypes';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import TableEquipment from 'components/admin/equipments/tableEquipment';
import { HeaderTitleBread, HeaderTitleBreadInteractivo, InteractivoBreadcrumb } from 'components/elements/breadcrumb/Breadcrumb';
import { getBreadCrum } from 'api/FetchData/rest/FilesFetch';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import TableEquipmentPart from 'components/admin/equipments/parts/tableEquipmentPart';
import { getBreadcrumbEquipment } from 'api/FetchData/breadcrumb/BreadcrumbService';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const equipmetId = context.query.equipo;
  const session = await getServerSession(context, authOptions);


  const getPropsData = async (session: any) => {
    try {

      const getEquipos = getEquipoInteractivoPartesById(equipmetId, session.accessToken);
      const getBread = getBreadcrumbEquipment(equipmetId, session.accessToken);

      const [equipos, breadcrumb] = await Promise.all([getEquipos, getBread]);

      return {
        props: {
          data: equipos,
          breadcrumb: breadcrumb,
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

  let title = `${data.name} (${data.code})`
  let equipmentParts = data.equipments_recursive;
  return (
    <>
      <div>
        <HeaderTitleBreadInteractivo title={title} breadcrumb={breadcrumbFile} />
      </div>
      <div className='overflow-y-auto h-full'>
        <TableEquipmentPart equipments={equipmentParts} />
      </div>
    </>
  )
}

Equipos.layout = MainMenu;
Equipos.key = 15;
export default Equipos
