import Footer from "components/Footer";
import MainLayout from '../../../layouts/mainLayout';
import TopBanner from "components/TopBanner";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { getSession } from "next-auth/client";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import PageWithLayoutType from "types/pageWithLayout";
import { FileRecursiveStructure } from "types/UsefullTypes";
import { getFilesById } from "api/FetchData/rest/FilesFetch";
import redirect from "nextjs-redirect";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const queryID = context.query.id;
  const session = await getSession(context);

  if (session) {
    const res = await getFilesById(queryID, session.accessToken);
    const data = await res.data;
    const dataFile = data.data[0]

    return {
      props: { dataFile, session }
    }
  } else {
    return {
      redirect: {
        destination: "/login",
        permanent: false,
      },
    }
  }
}

const Pfd: React.FunctionComponent = ({ dataFile }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  const router = useRouter();
  const [pfd] = useState<FileRecursiveStructure>(dataFile);
  if(pfd.id == 1044){
     useEffect(() => {
       window.location.assign("https://rut-op-antapaccay.manualinteractivo.com")
     })
     return(<></>)
  }
  return (
    <div>
      <Head>
        <title>Antappacay - {pfd.name} </title>
        <meta name="Diagrama de Flujos PFD's" content="PFD's" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">

        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">

          <TopBanner />
          <section className="container flex-1 h-0 px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow min-h-full space-y-3">
              <div>
                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 flex flex-row">
                  <div className="bg-white px-3 py-1 text-base font-semibold text-ant-blue-800 flex items-center hover:bg-ant-blue-200 hover:text-white rounded-lg border border-colorbottom2 hover:border-ant-blue-700 cursor-pointer"
                    onClick={() => { router.back() }}>
                    <div><i className="pi pi-chevron-left" /></div><div>Atras</div>
                  </div>
                  <div className='w-full flex flex-row-reverse'>
                    <p className="px-3 text-lg font-semibold text-ant-blue-800">PFD: <span className='text-base font-semibold'>{pfd.tag} </span></p>
                  </div>
                </div>
                <div>
                  <iframe src={pfd.description} frameBorder="0" className='w-full h-screen rounded-lg border border-ant-blue-100 mt-1.5'></iframe>
                </div>
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </main>
    </div>
  )
  
}
(Pfd as PageWithLayoutType).layout = MainLayout;
export default Pfd