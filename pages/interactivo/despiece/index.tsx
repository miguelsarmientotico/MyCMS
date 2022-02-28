import PageWithLayoutType from '../../../types/pageWithLayout';
import MainLayout from '../../../layouts/mainLayout';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import Head from 'next/head'
import { useRouter } from 'next/router';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getSession } from 'next-auth/client';
import { getEquipoInteractivoById } from 'api/FetchData/rest/InteractivosFetch';
import { Equipments } from 'types/EquipmentType';
import { useState } from 'react';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const equipoID = context.query.equipo_id;
  const session = await getSession(context);
  if (session) {
    const responseData = await getEquipoInteractivoById(equipoID, session.accessToken);
    const equipo = await responseData.data.data;
    return {
      props: { session, equipo }
    }
  } else {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }
}

const Despiece: React.FunctionComponent = ({ equipo }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [equipment, setEquipment] = useState<Equipments>(equipo);
  return (
    <div>
      <Head>
        <title>Despieces</title>
        <meta name="Despieces" content="Despieces" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">

        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">

          <TopBanner />
          <section className="container flex-1 h-0 px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow min-h-full space-y-3">
              <div>
                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 flex flex-row">
                  <div className="px-3 py-1 text-base font-semibold text-ant-blue-800 flex items-center hover:bg-ant-blue-200 hover:text-white rounded-lg border border-colorbottom2 hover:border-ant-blue-700 cursor-pointer"
                    onClick={() => { router.back() }}>
                    <div><i className="pi pi-chevron-left" /></div><div>Atras</div>
                  </div>
                  <div className='w-full flex flex-row-reverse'>
                    <p className="px-3 font-sans text-xl font-bold text-ant-blue-800"> {`${equipment.name}`}<span className='text-base font-semibold'>{`Tag: (${equipment.code})`}</span></p>
                  </div>
                </div>
                {equipment?.url_iteractivo &&  <div className='w-full h-screen mt-1 rounded-xl'>
                  <iframe src={equipment.url_iteractivo + ""} frameBorder="0" className='w-full h-full bg-black'></iframe>
                </div>}
               
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </main>
    </div>
  )
}
(Despiece as PageWithLayoutType).layout = MainLayout;
export default Despiece
