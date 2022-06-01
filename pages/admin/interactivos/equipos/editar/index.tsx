import React, { useRef, useState } from 'react'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getEquipoInteractivoById } from 'api/FetchData/rest/InteractivosFetch';
import { Equipments } from 'types/EquipmentType';
import Select from 'react-select';
import EditVideo from 'components/admin/equipments/edit/EditVideo';
import EditDataEquipment from 'components/admin/equipments/edit/EditDataEquipment';
import MainMenu from 'components/layouts/menus/mainMenu';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import { Toast } from 'primereact/toast';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { updateEquipmetById } from 'api/FetchData/procedures/EquipmentService';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  const getPropsData = async (session: any) => {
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

const tipo = [{ id: 0, value: "Editar Video" }, { id: 1, value: "Editar Datos" }]
const EDITAR_VIDEO = tipo[0];
const EDITAR_DATOS = tipo[1];
const EditarEquipo = ({ data }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login');
  const [equipment, setEquipment] = useState<Equipments>(data);
  const [editType, setEditType] = useState<any>(EDITAR_VIDEO);
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const toast = useRef<any>();

  const errorResponse = (message: any) => {
    setStateLoading(false);
    toast.current.show({ severity: 'error', summary: 'Ocurrio un problema', detail: 'No se pudo completar la operación', life: 3000 });
  };

  const successResponse = () => {
    setStateLoading(false);
    toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });
  }

  const editData = async (fullData: any) => {
    setStateLoading(true);
    const responseOk = await updateEquipmetById(equipment.id, fullData, session?.accessToken).catch(errorResponse);
    if (responseOk) {
      let equipoUpdata = responseOk.data.data.Equipo;
      setEquipment(equipoUpdata);
      successResponse();
      setEditType(EDITAR_VIDEO);
    }
  }
  return (
    <div>
      <Toast ref={toast} />
      <CustomSpinner state={stateLoading} />

      <div className='w-11/12 mx-auto  rounded-lg p-5'>
        <div className='mb-3'>
          <CustomButtonBack />
        </div>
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
              <EditDataEquipment equipment={equipment} editData={editData} />
          }

        </div>
      </div>
    </div>
  )
}

EditarEquipo.layout = MainMenu;
EditarEquipo.key = 15;
export default EditarEquipo
