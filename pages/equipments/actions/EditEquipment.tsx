import React, { useState } from 'react'
import PageWithLayoutType from '../../../types/pageWithLayout';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getEquipoInteractivoById } from 'api/FetchData/rest/InteractivosFetch';
import { Equipments } from 'types/EquipmentType';
import Select from 'react-select';
import EditVideo from 'components/equipments/edit/EditVideo';
import EditDataEquipment from 'components/equipments/edit/EditDataEquipment';
import MainMenu from 'components/layouts/menus/mainMenu';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  if (session) {
    try {
      const request = await getEquipoInteractivoById(queryID, session.accessToken);
      const response = await request.data;
      const dataSend = response.data;
      return {
        props: {
          data: dataSend,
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
  else {
    return {
       redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

const tipo = [{ id: 0, value: "Editar Video" }, { id: 1, value: "Editar Datos" }]

const EditEquipment = ({ data }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login');
  const [equipment, setEquipment] = useState<Equipments>(data);
  const [editType, setEditType] = useState<any>(tipo[0]);

  return (
    <div>
      <div className='w-11/12 mx-auto mt-10 rounded-lg p-5'>
        <div className='text-xl font-semibold dark:text-white'>{`Equipo: ${equipment.name}`}</div>
        <div className='mt-5'>
          <Select
            className="z-20"
            options={tipo}
            value={editType}
            onChange={(option) => setEditType(option)}
            getOptionLabel={(option) => option.value}
            getOptionValue={(option) => option.value}
            placeholder="Seleccione tipo de Edición"
            noOptionsMessage={() => (<div> No se encontraro resultados </div>)} />
        </div>
        <div>
          <div className='w-full h-1 bg-white my-2 transform scale-y-50'></div>
          {
            editType.id == 0 ?
              <EditVideo equipment={equipment} session={session} />
              :
              <EditDataEquipment equipment={equipment} session={session} />
          }

        </div>
      </div>
    </div>
  )
}

EditEquipment.layout = MainMenu;
EditEquipment.key = 15;
export default EditEquipment
