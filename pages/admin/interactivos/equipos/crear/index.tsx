import React, { useRef, useState } from 'react'
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import MainMenu from 'components/layouts/menus/mainMenu';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import useCustomSession from 'hooks/useCustomSession';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { useFormik } from 'formik';
import * as Yup from 'yup'
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import { Button } from 'primereact/button';
import { createEquipment } from 'api/FetchData/procedures/EquipmentService';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import { Toast } from 'primereact/toast';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import FormCreateEquipment from 'components/admin/equipments/create/FormCreateEquipment';
import { hasPermissionRole, redirectError403 } from 'api/Utils/UtilPermissions';
export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession(context, authOptions);
  const getPropsData = async (session: any) => {
    return {
      props: {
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

const CrearEquipo = ({ }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession('login');
  const [stateLoading, setStateLoading] = useState<boolean>(false);
  const toast = useRef<any>(null);
  const resetForm = useRef<any>(null);

  const errorResponse = (message: any) => {
    setStateLoading(false);
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };

  const successResponse = () => {
    setStateLoading(false);
    toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: "Se creo correctamente", life: 2000 })
    resetForm.current();
  }

  const saveData = async (procedure: any) => {
    setStateLoading(true);
    const responseOk = await createEquipment(procedure, session?.accessToken).catch(errorResponse)
    if (responseOk) {
      successResponse();
    }
  }


  return (

    <div className='w-11/12 mx-auto  rounded-lg p-5'>
      <CustomSpinner state={stateLoading} />
      <Toast ref={toast} />
      <div className='mb-4'>
        <div className='mb-3'>
          <CustomButtonBack></CustomButtonBack>
        </div>
        <div className='text-xl font-semibold dark:text-white'>Crear Equipo</div>

      </div>
      <FormCreateEquipment reset={resetForm}
        createData={saveData} />

    </div>


  )
}

CrearEquipo.layout = MainMenu;
CrearEquipo.key = 15;
export default CrearEquipo
