import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { ChevronLeftIcon } from '@heroicons/react/solid';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { useRouter } from 'next/router'; import { getSession, useSession } from "next-auth/client"
import Footer from 'components/Footer';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { getAllTroubleShooting } from 'api/FetchData/rest/TroubleShooting';
import TopBanner from 'components/TopBanner';
import { TroubleShooting } from 'types/TroubleShootingType';

const troubleS: TroubleShooting[] = [
  {
    "id": 96,
    "event": "Desprendimiento de liner centrador de carga.",
    "date": "2021-12-02T00:00:00.000000Z",
    "description": "1",
    "attributed_cause": "• Caída de liner de centrador de carga posterior derecho en feeder 01 del circuito paralelo.\n    • Presencia de metales debido al acarreo de mineral de zona con billas.",
    "superintendent": "Ricardo Milos Chávez",
    "supervisor": "Adrían Vera Lazo",
    "operators": "Mario Medrano Ruíz",
    "downtime": "4",
    "details": "Parada de feeder.\nMetales",
    "take_actions": "Solicitar la programacion del mantenimiento de circuito de zaranda paralela.",
    "results": "Se logró resolver el problema",
    "equipment_id": 5,
    "deleted_at": null,
    "created_at": "2021-12-02T22:08:46.000000Z",
    "updated_at": "2021-12-02T22:08:46.000000Z",
    "equipment": {
      "id": 5,
      "file_id": null,
      "code": "COD001",
      "name": "equipo 3",
      "name_english": "name_english",
      "main": null,
      "cover": "https://antapaccay.relengcorp.com/api/storage?path=equipos/BN-1_162904881261a5145493e50.jpg",
      "gift": null,
      "description_1": "Descripcion",
      "description_2": "1",
      "type": 1,
      "url_iteractivo": null,
      "video": null,
      "video_imagen": null,
      "parent_id": 2,
      "deleted_at": null,
      "created_at": "2021-11-29T17:56:36.000000Z",
      "updated_at": "2021-11-29T17:58:02.000000Z"
    },
    "attachments": [
      {
        "id": 121,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/Nicf4erQgb1638457726.jpeg",
        "name": "Nicf4erQgb1638457726.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 96,
        "deleted_at": null,
        "created_at": "2021-12-02T22:08:46.000000Z",
        "updated_at": "2021-12-02T22:08:46.000000Z",
        "base64": "",
        "status": true
      },
      {
        "id": 122,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/ZejjlHLQb61638457726.jpeg",
        "name": "ZejjlHLQb61638457726.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 96,
        "deleted_at": null,
        "created_at": "2021-12-02T22:08:46.000000Z",
        "updated_at": "2021-12-02T22:08:46.000000Z",
        "base64": "",
        "status": true
      }
    ]
  },
  {
    "id": 97,
    "event": "Presencia de billas en ruma",
    "date": "2021-12-02T00:00:00.000000Z",
    "description": "1",
    "attributed_cause": "Presencia de metales debido al acarreo de mineral de zona con billas.",
    "superintendent": "Lorena Valdéz Puma",
    "supervisor": "Andrée Mendiola Arredondo",
    "operators": "Edgardo Quispe Torres",
    "downtime": "4",
    "details": "Metales",
    "take_actions": "Mantener constante comunicación e inpseccion en ruma cuando se tenga apoyo de otras areas (mina) y baja ruma de gruesos (Antapaccay",
    "results": "Problema resuelto correctamente",
    "equipment_id": 4,
    "deleted_at": null,
    "created_at": "2021-12-02T22:12:19.000000Z",
    "updated_at": "2021-12-02T22:12:19.000000Z",
    "equipment": null,
    "attachments": [
      {
        "id": 123,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/FKMpXiEw7s1638457939.jpeg",
        "name": "FKMpXiEw7s1638457939.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 97,
        "deleted_at": null,
        "created_at": "2021-12-02T22:12:19.000000Z",
        "updated_at": "2021-12-02T22:12:19.000000Z",
        "base64": "",
        "status": true
      },
      {
        "id": 124,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/GmNsZNHc4f1638457939.jpeg",
        "name": "GmNsZNHc4f1638457939.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 97,
        "deleted_at": null,
        "created_at": "2021-12-02T22:12:19.000000Z",
        "updated_at": "2021-12-02T22:12:19.000000Z",
        "base64": "",
        "status": true
      }
    ]
  },
  {
    "id": 98,
    "event": "Detenciones por desalineamiento por lluvias",
    "date": "2021-12-02T00:00:00.000000Z",
    "description": "1",
    "attributed_cause": "Se instaló toldera en la cola de la faja, con esto se consiguió evitar el ingreso de agua en esta zona, pero debido, a que el agua de lluvia moja la faja a lo largo de recorrido, y esta es arrastra hasta a la cola, esta acción, que evita el ingreso de agua a la zona los motores y componentes de la cola, es ineficaz, para evitar el desalineamiento.",
    "superintendent": "Maria Tapia",
    "supervisor": "Edmundo Gómez",
    "operators": "Richard Mendoza",
    "downtime": "3",
    "details": "No detalla",
    "take_actions": "• Se debe evaluar el desgaste a que está expuesto el borde de la faja.",
    "results": "La medida más eficaz para controlar el desalineamiento fue la colocación, por lo que se recomienda, que se vuelvan a instalar estos polines verticales tanto en la zona de carga, como en el retorno además de analizar la colocación en otras zonas críticas.",
    "equipment_id": 5,
    "deleted_at": null,
    "created_at": "2021-12-02T22:26:46.000000Z",
    "updated_at": "2021-12-02T22:26:46.000000Z",
    "equipment": {
      "id": 5,
      "file_id": null,
      "code": "COD001",
      "name": "equipo 3",
      "name_english": "name_english",
      "main": null,
      "cover": "https://antapaccay.relengcorp.com/api/storage?path=equipos/BN-1_162904881261a5145493e50.jpg",
      "gift": null,
      "description_1": "Descripcion",
      "description_2": "1",
      "type": 1,
      "url_iteractivo": null,
      "video": null,
      "video_imagen": null,
      "parent_id": 2,
      "deleted_at": null,
      "created_at": "2021-11-29T17:56:36.000000Z",
      "updated_at": "2021-11-29T17:58:02.000000Z"
    },
    "attachments": [
      {
        "id": 125,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/w17BwNkOwR1638458806.jpeg",
        "name": "w17BwNkOwR1638458806.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 98,
        "deleted_at": null,
        "created_at": "2021-12-02T22:26:46.000000Z",
        "updated_at": "2021-12-02T22:26:46.000000Z",
        "base64": "",
        "status": true
      },
      {
        "id": 126,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/EJv3LPbe171638458806.jpeg",
        "name": "EJv3LPbe171638458806.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 98,
        "deleted_at": null,
        "created_at": "2021-12-02T22:26:46.000000Z",
        "updated_at": "2021-12-02T22:26:46.000000Z",
        "base64": "",
        "status": true
      }
    ]
  },
  {
    "id": 99,
    "event": "Desprendimiento de chumacera del pistón del deflector faja #3",
    "date": "2021-12-02T00:00:00.000000Z",
    "description": "1",
    "attributed_cause": "Rotura del acople de la manguera de hidrolina y el desprendimiento de la chumacera de un pistón",
    "superintendent": "Marco Zevallos",
    "supervisor": "Rinaldo Villanueva",
    "operators": "Alor Janampa",
    "downtime": "2",
    "details": "Mantenimiento correctivo chute faja 3",
    "take_actions": "Al inicio se adiciono hidrolina para que moviera el pistón, pero no dio resultado.\nLuego se procedió jalar un lado con tecle mecánico de tal manera uno se desplazaba con el tecle y el otro con el pistón logrando desplazar el deflector.",
    "results": "Se logra mover el deflector con apoyo de tecle mecánico poniendo el deflector en el lado zaranda primaria (60%) zaranda paralela (40%) para retomar el tonelaje en 1100 tmh promedio.",
    "equipment_id": 5,
    "deleted_at": null,
    "created_at": "2021-12-02T22:30:58.000000Z",
    "updated_at": "2021-12-02T22:30:58.000000Z",
    "equipment": {
      "id": 5,
      "file_id": null,
      "code": "COD001",
      "name": "equipo 3",
      "name_english": "name_english",
      "main": null,
      "cover": "https://antapaccay.relengcorp.com/api/storage?path=equipos/BN-1_162904881261a5145493e50.jpg",
      "gift": null,
      "description_1": "Descripcion",
      "description_2": "1",
      "type": 1,
      "url_iteractivo": null,
      "video": null,
      "video_imagen": null,
      "parent_id": 2,
      "deleted_at": null,
      "created_at": "2021-11-29T17:56:36.000000Z",
      "updated_at": "2021-11-29T17:58:02.000000Z"
    },
    "attachments": [
      {
        "id": 127,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/vhT3GKVc921638459058.jpeg",
        "name": "vhT3GKVc921638459058.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 99,
        "deleted_at": null,
        "created_at": "2021-12-02T22:30:58.000000Z",
        "updated_at": "2021-12-02T22:30:58.000000Z",
        "base64": "",
        "status": true
      },
      {
        "id": 128,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/LIqF0cjcxn1638459058.jpeg",
        "name": "LIqF0cjcxn1638459058.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 99,
        "deleted_at": null,
        "created_at": "2021-12-02T22:30:58.000000Z",
        "updated_at": "2021-12-02T22:30:58.000000Z",
        "base64": "",
        "status": true
      }
    ]
  },
  {
    "id": 100,
    "event": "Deslizamiento de material",
    "date": "2021-12-02T00:00:00.000000Z",
    "description": "1",
    "attributed_cause": "Deslizamiento de material de la parte baja del chute de finos de la zaranda paralela, constituido por material húmedo, arcilloso con material granulado.",
    "superintendent": "Marco Zevallos",
    "supervisor": "Rinaldo Villanueva",
    "operators": "Alor Janampa",
    "downtime": "7",
    "details": "Deslizamiento de material de la parte baja del chute de finos de la zaranda paralela, constituido por material húmedo.",
    "take_actions": "Desacoplar el reductor de la polea de cabeza , mientras se continua con limpieza de la faja # 9 y se procede al arranque, observando que hay movimiento normal.",
    "results": "e logra poner la faja en movimiento y liberar y retirar el material que quedo en el interior de los chutes el cual sale como sobrecarga sobre la faja.",
    "equipment_id": 5,
    "deleted_at": null,
    "created_at": "2021-12-02T22:42:44.000000Z",
    "updated_at": "2021-12-02T22:42:44.000000Z",
    "equipment": {
      "id": 5,
      "file_id": null,
      "code": "COD001",
      "name": "equipo 3",
      "name_english": "name_english",
      "main": null,
      "cover": "https://antapaccay.relengcorp.com/api/storage?path=equipos/BN-1_162904881261a5145493e50.jpg",
      "gift": null,
      "description_1": "Descripcion",
      "description_2": "1",
      "type": 1,
      "url_iteractivo": null,
      "video": null,
      "video_imagen": null,
      "parent_id": 2,
      "deleted_at": null,
      "created_at": "2021-11-29T17:56:36.000000Z",
      "updated_at": "2021-11-29T17:58:02.000000Z"
    },
    "attachments": [
      {
        "id": 129,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/kmcSEC2Ugr1638459764.jpeg",
        "name": "kmcSEC2Ugr1638459764.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 100,
        "deleted_at": null,
        "created_at": "2021-12-02T22:42:44.000000Z",
        "updated_at": "2021-12-02T22:42:44.000000Z",
        "base64": "",
        "status": true
      },
      {
        "id": 130,
        "format": "jpeg",
        "url": "https://antapaccay.relengcorp.com/api/storage?path=attachmentsImagenes/1_2/uSfBph02ve1638459764.jpeg",
        "name": "uSfBph02ve1638459764.jpeg",
        "model_type": 2,
        "attachmentable_type": "App\\Models\\equipos\\Troubleshooting",
        "attachmentable_id": 100,
        "deleted_at": null,
        "created_at": "2021-12-02T22:42:44.000000Z",
        "updated_at": "2021-12-02T22:42:44.000000Z",
        "base64": "",
        "status": true
      }
    ]
  }
]

/*export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context);
  if (session) {
    try {
      const resLevel = await getAllTroubleShooting(session.accessToken);
      const payloadLevel = await resLevel.data;
      const data = payloadLevel.data[0];
      return { props: { data, session } }
    } catch (error) {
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
        destination: '/login',
        permanent: false,
      },
    }
  }
}
*/


const Troubleshooting: React.FunctionComponent = (/*{ data }: InferGetServerSidePropsType<typeof getServerSideProps>*/) => {
  const router = useRouter();
  const [session, loading] = useSession();
  const [trouble, setTrouble] = useState<TroubleShooting[]>(troubleS);

  useEffect(() => {
    if (!session) {
      if (!loading) {
        router.push('/login');
      }
    }
  }, [loading])

  if (typeof window !== "undefined" && loading) return null;

  return (
    <div>
      <Head>
        <title>Main</title>
        <meta name="description" content="TrobuleShooting" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="bg-center bg-no-repeat bg-cover bg-fondo-login">

        <div className="flex flex-col justify-end flex-1 min-h-screen bg-white bg-opacity-80">

          <TopBanner />
          <section className="container flex-1 h-0 px-8 py-8 mx-auto bg-white bg-opacity-80">
            <div className="flex flex-col flex-grow min-h-full space-y-3">
              <div className="flex ">
                <button className="w-auto px-3 bg-white border-2 border-black rounded-lg bg-opacity-70" onClick={() => { router.back() }}>
                  <div className="flex items-center">
                    <ChevronLeftIcon className="w-auto h-6 m-0 -ml-2 text-black" />
                    <p className="text-black">Atras</p>
                  </div>
                </button>
              </div>
              <div>
                <div className="w-full h-auto p-3 rounded-lg bg-colorbottom2 bg-opacity-40 space-y-2">
                  <p className="px-3 text-base font-semibold text-green-500">
                    <span><i className="pi pi-home" />HOME</span>
                    <span><i className="pi pi-chevron-right" />{'Troubleshooting'}</span>
                  </p>
                  <p className="px-3 font-sans text-3xl font-bold text-green-600">{'Troubleshooting'} </p>
                </div>

                <div className="flex-1">
                  <div className="shadow overflow-hidden border border-gray-200 rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-5/12" >
                            Evento
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12" >
                            Operador
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-4/12" >
                            Fecha
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {
                          trouble?.map((item: TroubleShooting) => {
                            return (
                              <tr className="cursor-pointer" onClick={() => {

                              }}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-gray-700"> {item.event}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap  text-gray-500">
                                  <div className=" text-gray-900">{item.operators}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap  text-gray-500">
                                  <div className=" text-gray-900">{(new Date(item.date)).toDateString()}</div>
                                </td>
                              </tr>
                            )
                          })
                        }
                      </tbody>
                    </table>
                  </div>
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

(Troubleshooting as PageWithLayoutType).layout = MainLayout;

export default Troubleshooting;

