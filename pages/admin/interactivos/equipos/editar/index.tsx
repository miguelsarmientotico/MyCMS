import React, { useRef, useState } from 'react'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getEquipoAndDetailsFiles, getEquipoInteractivoById } from 'api/FetchData/rest/InteractivosFetch';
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
import EditInteractivo from 'components/admin/equipments/edit/EditInteractivo';
import { EnumEditEquipment } from 'types/equipment/EquipmentPart';
import { FilterEditEquipment } from 'components/admin/equipments/utilities/FilterEditEquipment';
import { type } from 'os';
import EditDocuments from 'components/admin/equipments/edit/EditDocuments';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getServerSession(context, authOptions);
  const getPropsData = async (session: any) => {
    try {
      const getEquipo = getEquipoInteractivoById(queryID, session.accessToken);
   
      const [request] = await Promise.all([getEquipo]);

      const response = request.data;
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


const defaultType = EnumEditEquipment.VIDEO;



const EditarEquipo = ({ data }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login');
  const [equipment, setEquipment] = useState<Equipments>(data);
  const [editType, setEditType] = useState<any>(defaultType);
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
      setEditType(defaultType);
    }
  }


  const ContenidoMain = () => {
    switch (editType) {
      case EnumEditEquipment.VIDEO:
        return <EditVideo equipment={equipment} session={session} setEquipment={setEquipment} />
      case EnumEditEquipment.DATA:
        return <EditDataEquipment equipment={equipment} editData={editData} />
      case EnumEditEquipment.DOCUMENTOS:
        return <EditDocuments equipment={equipment} />
      case EnumEditEquipment.INTERACTIVO:
        return <EditInteractivo equipment={equipment} session={session} setEquipment={setEquipment} />

      default:
        return <></>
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
        <div className='my-5 w-full'>
          <FilterEditEquipment
            onChange={(value) => { setEditType(value) }}
            value={editType}
          />
        </div>

        <div>
         
            {editType == EnumEditEquipment.VIDEO && <EditVideo equipment={equipment} session={session} setEquipment={setEquipment} />}
            {editType == EnumEditEquipment.DATA && <EditDataEquipment equipment={equipment} editData={editData} />}
            {editType == EnumEditEquipment.DOCUMENTOS && <EditDocuments equipment={equipment}  />}
  

        </div>
      </div>
    </div>
  )
}

EditarEquipo.layout = MainMenu;
EditarEquipo.key = 15;
export default EditarEquipo
