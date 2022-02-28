import React, { useState, useRef } from 'react';
import useSWR from 'swr';
import { useSession } from "next-auth/client"
import type { UserToken } from '../../../services/auth-header';
import { FcDocument } from '@react-icons/all-files/fc/FcDocument';
import { FcClapperboard } from '@react-icons/all-files/fc/FcClapperboard';
import { FcOrgUnit } from '@react-icons/all-files/fc/FcOrgUnit';
import { FcMindMap } from '@react-icons/all-files/fc/FcMindMap';
import type { File } from 'types/fileManager'
import type { Response } from 'types/fileManager'
import type { EnlaceHistory } from 'types/fileManager'
import type { Enlace } from 'types/fileManager'
import { fetcher } from 'api/RelengAPI/RelengAPI';
import { Chart } from 'primereact/chart';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

declare module "primereact/dialog";

const endpointsLevel = {
  init: `${process.env.RELENG_API_HOST}levels`,
  others: `${process.env.RELENG_API_HOST}levelEspecific/`,
  post: `${process.env.RELENG_API_HOST}createLevel`,
  delete: `${process.env.RELENG_API_HOST}deleteLevel`
};

const endpointsFile = {
  init: `${process.env.RELENG_API_HOST}files`,
  others: `${process.env.RELENG_API_HOST}fileEspecific/`,
  post: `${process.env.RELENG_API_HOST}createFiles`
};
const DashboardInitial = () => {

  const menu = useRef<any>(null);
  const cm2 = useRef<any>(null);

  const [token, setToken] = useState<UserToken | null>(null);
  const [session, loading] = useSession();
  const [endpoint, setEndpoint] = useState(endpointsLevel.init);
  const [id, setId] = useState("");
  const [type, setType] = useState<"level" | "file">("level");
  const [enlace, setEnlace] = useState<Enlace>({
    endpoint: endpoint,
    id: id,
    type: type
  });

  const { data, error, mutate, isValidating } = useSWR([enlace.endpoint, enlace.id, enlace.type, session], fetcher);

  /**
   * issues: concatenacion de data */
  const issues: Response | null = data ? data : null;
  /**
   * isEmpty: 
   * si data existe y [0] existe y si su tamaño es 0 return true */
  const isEmpty = data?.levels?.length === 0;
  /**
   * isRefreshing: 
   * isValidating === true y data:existe y data.length === size
   */
  const isRefreshing = isValidating && (typeof data !== 'undefined');

  /**Funcion de Historial de Navegación*/
  const [enlaceHistory, setEnlaceHistory] = useState<EnlaceHistory[]>([{ name: "Home", id: '', type: "level" }]);
  /**Funcion de Abrir Dialog*/
  const [isLevel, setIsLevel] = useState<boolean>(true);
  const [isFolder, setIsFolder] = useState<boolean>(false);
  const [isFile, setIsFile] = useState<boolean>(false);

  React.useEffect(() => {
    setToken(token);
  }, []);

  React.useEffect(() => {
    setIsFolder(enlaceHistory.length !== 1);
    setIsFile(enlaceHistory[enlaceHistory.length - 1].type === "file");
    mutate()
    console.log("hubo una actualizacion")
  }, [enlaceHistory]);

  const [fileCurrentSelected, setFileCurrentSelected] = useState<File | null>(null);
  /**
   * Selecciona los datos del Objeto seleccionado
   */

  const SelectCurrentFile = (file: File) => {
    console.log("se selecciono:", file)
    console.log("se selecciono file:", file.code_primary)
    setFileCurrentSelected(file)
  }


  const changeReturnLevel = (index: number) => {
    setEnlaceHistory(enlaceHistory.slice(0, index + 1));
    let endpoint: string = endpointsLevel.init;
    let id: string = enlaceHistory[index].id;
    let type: "level" | "file" = enlaceHistory[index].type;
    if (id === '') {
      endpoint = endpointsLevel.init;
    }
    if (id !== '') {
      if (type === "level") {
        endpoint = endpointsLevel.others;
      }
      if (type === "file") {
        endpoint = endpointsFile.others;
      }
    }
    setEnlace({
      endpoint: endpoint,
      id: id,
      type: type
    });
  }


  const changeFile = async (file: File) => {
    let endpoint: string = endpointsLevel.init;
    let historyTemp: EnlaceHistory = {
      name: file?.name,
      id: file?.id!.toString(),
      type: "file"
    }
    setEnlaceHistory([...enlaceHistory, historyTemp]);

    if (file?.id.toString() === '') {
      endpoint = endpointsLevel.init;
    }
    if (file?.id.toString() !== '') {
      //if(type === "level"){
      //endpoint = endpointsLevel.others;
      //}
      //if(type === "file"){
      endpoint = endpointsFile.others;
      //}
    }

    setEnlace({
      endpoint: endpoint,
      id: file?.id.toString(),
      type: "file"
    });
  }

  const multiAxisOptionsInitial: any = {
    stacked: false,
    maintainAspectRatio: false,
    aspectRatio: .6,
    plugins: {
      legend: {
        labels: {
          color: '#495057'
        }
      }
    },
    scales: {
      x: {
        ticks: {
          color: '#495057'
        },
        grid: {
          color: '#ebedef'
        }
      },
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        ticks: {
          color: '#495057'
        },
        grid: {
          color: '#ebedef'
        }
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        ticks: {
          color: '#495057'
        },
        grid: {
          drawOnChartArea: false,
          color: '#ebedef'
        }
      }
    }
  };

  const multiAxisDataInitial: any = {
    labels: ['Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre', 'Enero', 'Febrero'],
    datasets: [{
      label: 'Documentos',
      fill: false,
      borderColor: '#42A5F5',
      yAxisID: 'y',
      tension: .4,
      data: [65, 59, 80, 81, 56, 55, 10]
    }, {
      label: 'Interactivos',
      fill: false,
      borderColor: '#00bb7e',
      yAxisID: 'y1',
      tension: .4,
      data: [0, 0, 4, 5, 12, 15, 15]
    }, {
      label: 'Videos',
      fill: false,
      borderColor: '#00bcd4',
      yAxisID: 'y1',
      tension: .4,
      data: [0, 0, 0, 1, 2, 3, 4]
    }]
  };

  const [products, setProducts] = React.useState<any>([
    // { id: "1", nombre: "DESCRIPCIÓN GENERAL EN DOCUMENTOS POR PARTE DE PROCESOS", tipo: "pdf" },
    // { id: "2", nombre: "DESCRIPCIÓN GENERAL DE CONTENIDOS POR PARTE DE MECÁNICA", tipo: "pdf" },
    // { id: "3", nombre: "DESCRIPCIÓN GENERAL DE CONTROL DE PROCESOS", tipo: "pdf" },
    // { id: "4", nombre: "Criterios de Diseño en Parte Eléctrica", tipo: "pdf" },
    // { id: "5", nombre: "Balance de Materiales", tipo: "pdf" },
    // { id: "6", nombre: "Filosofia de Operacion Proyecto MLP_INCO", tipo: "pdf" },
    // { id: "1", nombre: "Criterio de Diseño de Procesos", tipo: "pdf" },
    // { id: "2", nombre: "Filosofia de Control Proyecto MLP_INCO", tipo: "pdf" },
    // { id: "3", nombre: "DESCRIPCIÓN GENERAL DE CONTROL DE PROCESOS", tipo: "pdf" },
    // { id: "4", nombre: "Criterios de Diseño en Parte Eléctrica", tipo: "pdf" },
    // { id: "5", nombre: "FUNDAMENTOS DE PROCESO EN ACOPIO Y RECUPERACIÓN DE MINERAL GRUESO", tipo: "pdf" },
    // { id: "6", nombre: "NARRATIVA DESCRIPTIVA DE LA CORREA DE ALIMENTACIÓN A STOCKPILE (120-CV-007) Y ACOPIO DE MINERAL GRUESO", tipo: "pdf" },
  ]);

  const [multiAxisData, setMultiAxisData] = React.useState<any>(multiAxisDataInitial);
  const [multiAxisOptions, setMultiAxisOptions] = React.useState<any>(multiAxisOptionsInitial);

  const [visible, setVisible] = React.useState(false);
  const [nestedVisible, setNestedVisible] = React.useState(false);
  //localStorage.theme = 'dark';

  return (
    <>
      {/**Tercera Columna
        * Opcion
        */}
      {/**Herramientas de la opcion*/}
      <div className="flex flex-col w-full h-full px-8 py-8 overflow-y-auto bg-gray-50">
        <div className="flex flex-row flex-wrap hidden w-full">
          <div className="w-full h-auto px-4 py-2 lg:w-1/2">
            <div className="w-full h-20 bg-white border-2 border-gray-500 shadow-lg rounded-2xl">
            </div>
          </div>
          <div className="w-full h-auto px-4 py-2 lg:w-1/2">
            <div className="w-full h-20 bg-white border-2 border-gray-500 shadow-lg rounded-2xl">
            </div>
          </div>
        </div>
        <div className="flex flex-row flex-wrap w-full">
          <div className="w-full h-auto px-4 py-2 xl:w-1/4 lg:w-1/2">
            <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl">
              <div className="absolute right-3 top-3">
                <FcDocument className="w-12 h-12" />
              </div>
              <p className="w-4/5 text-sm font-semibold text-gray-600 align-middle min-h-8">
                Documentos Subidos
              </p>
              <p className="w-4/5 py-2 text-base font-bold text-gray-800 align-middle min-h-8">
                168
              </p>
              <p className="w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                <span className="text-green-400">0 nuevos</span> subidos recientemente
              </p>
            </div>
          </div>
          <div className="w-full h-auto px-4 py-2 xl:w-1/4 lg:w-1/2">
            <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl">
              <div className="absolute right-3 top-3">
                <FcClapperboard className="w-12 h-12" />
              </div>
              <p className="w-4/5 text-sm font-semibold text-gray-600 align-middle min-h-8">
                Videos Subidos
              </p>
              <p className="w-4/5 py-2 text-base font-bold text-gray-800 align-middle min-h-8">
                17
              </p>
              <p className="w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                <span className="text-green-400">3 nuevos</span> subidos recientemente
              </p>
            </div>
          </div>
          <div className="w-full h-auto px-4 py-2 xl:w-1/4 lg:w-1/2">
            <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl space-y-2">
              <div className="absolute right-3 top-3">
                <FcOrgUnit className="w-12 h-12" />
              </div>
              <p className="w-4/5 text-sm font-semibold text-gray-600 align-middle min-h-8">
                Equipos Interactivos: 15
              </p>
              <p className="flex flex-row items-center w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                <p className="w-4/5">
                  Cantidad con Despiece:
                </p>
                <p className="w-1/5 font-semibold">
                  15
                </p>
              </p>
              <p className="flex flex-row items-center w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                <p className="w-4/5">
                  Cantidad con Videos:
                </p>
                <p className="w-1/5 font-semibold">
                  15
                </p>
              </p>
            </div>
          </div>
          <div className="w-full h-auto px-4 py-2 xl:w-1/4 lg:w-1/2">
            <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl">
              <div className="absolute right-3 top-3">
                <FcMindMap className="w-12 h-12" />
              </div>
              <p className="w-4/5 text-sm font-semibold text-gray-600 align-middle min-h-8">
                Planos Subidos
              </p>
              <p className="w-4/5 py-2 text-base font-bold text-gray-800 align-middle min-h-8">
                4
              </p>
              <p className="w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                <span className="text-green-400">1 nuevos</span> subidos recientemente
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-row flex-wrap w-full">
          <div className="w-full h-auto px-4 py-2 xl:w-1/2 lg:w-1/2">
            <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl">
              <p className="w-4/5 text-xl font-semibold text-gray-600 align-middle min-h-8">
                Documentos Recientes
              </p>
              <div className="p-6">
                <DataTable value={products} header="Documentos Subidos" responsiveLayout="scroll" scrollable scrollHeight="flex">
                  <Column field="id" header="ID" />
                  <Column field="nombre" header="Nombre" />
                  <Column field="tipo" header="Tipo" />
                </DataTable>
              </div>
            </div>
          </div>
          <div className="w-full h-auto px-4 py-2 xl:w-1/2 lg:w-1/2">
            <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl">
              <p className="w-4/5 text-xl font-semibold text-gray-600 align-middle min-h-8">
                Documentos-Videos-Interactivos
              </p>
              <div className="p-6">
                <Chart type="line" data={multiAxisData} options={multiAxisOptions} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DashboardInitial;
