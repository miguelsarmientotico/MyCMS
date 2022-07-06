import PageWithLayoutType from '../../../types/pageWithLayout';
import MainLayout from '../../../layouts/mainLayout';
import TopBanner from 'components/TopBanner';
import Footer from 'components/Footer';
import Head from 'next/head'
import { useRouter } from 'next/router';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getEquipoAndDetailsFiles, getEquipoInteractivoById } from 'api/FetchData/rest/InteractivosFetch';
import { Equipments } from 'types/EquipmentType';
import { useRef, useState } from 'react';
import useCustomSession from 'hooks/useCustomSession';
import { getServerSession } from 'next-auth';
import { authOptions } from 'pages/api/auth/[...nextauth]';
import { getMainLevelData } from 'api/FetchData/rest/LevelsFetch';
import MenuOverlay from 'components/interactivo/MenuOverlay';

export const getServerSideProps: GetServerSideProps = async (context) => {
  const equipoID = context.query.equipo_id;
  const session = await getServerSession(context, authOptions);

  if (session) {

    const getEquipoBy = getEquipoInteractivoById(equipoID, session.accessToken);
    const getMainLevel = getMainLevelData(session.accessToken);
    const getFilesEquipment = getEquipoAndDetailsFiles(equipoID, session.accessToken);

    const [responseData, resMain, files] = await Promise.all([getEquipoBy, getMainLevel, getFilesEquipment]);

    const equipo = await responseData.data.data;
    const dataLevelsMain = resMain.data.data[0];
    return {
      props: { session, equipo, dataLevelsMain, files }
    }
  } else {
    return {
      redirect: {
        destination: `/login?origin=${context.resolvedUrl}`,
        permanent: false,
      },
    }
  }
}

const Despiece: React.FunctionComponent = ({ equipo, dataLevelsMain, files }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const { session, router } = useCustomSession("/login");
  const [equipment, setEquipment] = useState<Equipments>(equipo);
  const op = useRef<any>();
  return (
    <div>
      <Head>
        <title>Despieces</title>
        <meta name="Despieces" content="Despieces" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">

        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">
          <MenuOverlay refer={op} files={files} />
          <TopBanner dataLevelsMain={dataLevelsMain} />
          <section className="container flex-1 h-0 px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow min-h-full space-y-3">
              <div>
                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 flex flex-row">
                  <div className="px-3 py-1 text-base font-semibold text-green-800 flex items-center hover:bg-green-200 rounded-lg border border-colorbottom2 hover:border-green-700 cursor-pointer"
                    onClick={() => { router.back() }}>
                    <div><i className="pi pi-chevron-left" /></div><div>Atras</div>
                  </div>
                  <div className='w-full flex flex-row-reverse'>
                    <p className="px-3 font-sans text-sm md:text-xl font-bold text-green-800">
                      {`${equipment.name}`}
                      <span className='text-xs md:text-base font-semibold ml-1'>{`Tag: (${equipment.code})`}</span>
                      <i className='pi pi-folder-open mx-2 p-3 border border-green-800 hover:bg-green-200 rounded-full cursor-pointer'
                        onClick={(e) => { op.current.toggle(e) }} />
                    </p>

                  </div>
                </div>
                {equipment?.url_iteractivo && <div className='w-full h-screen'>
                  <iframe src={equipment.url_iteractivo + ""} frameBorder="0" className='w-full h-full'></iframe>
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
