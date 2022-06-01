import React, { useState, useRef } from 'react';
import useSWR from 'swr';
import { useSession } from "next-auth/react"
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
import { TabView, TabPanel } from 'primereact/tabview';
import {DashboardService} from 'api/RelengAPI/DashboardControllers/DashboardController';
import {DashboardSingle} from 'components/layouts/dashboards/DashboardSingle';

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

export async function getServerSideProps() {
  // Fetch data from external API
  const dashboard:DashboardService = new DashboardService();
  const data:any = await dashboard.getAllAreas();
  // Pass data to the page via props
  return { props: { data } }
}

function DashboardInitial ({data}:any) {
  const [data2, setData2] = React.useState<any>(data);
  const dashboard:DashboardService = new DashboardService();
  React.useEffect(()=>{
   
    dashboard.getAllAreas().then((value:any)=>{
      console.log("dasboardData Props", data);
      console.log("dashboard DATA", value)
      //console.log("value dash",value);
      setData2(value);
    });
  },[]);
  console.log("data", data);
  const menu = useRef<any>(null);
  const cm2 = useRef<any>(null);

  const [token, setToken] = useState<UserToken | null>(null);
  //const { data: session, status } = useSession();
  const [endpoint, setEndpoint] = useState(endpointsLevel.init);
  const [id, setId] = useState("");
  const [type, setType] = useState<"level" | "file">("level");
  const [enlace, setEnlace] = useState<Enlace>({
    endpoint: endpoint,
    id: id,
    type: type
  });

  //const { data, error, mutate, isValidating } = useSWR([enlace.endpoint, enlace.id, enlace.type, session], fetcher);
  //const { data, error, mutate, isValidating } = useSWR( [] ,dashboard.getFirstLevel);

  /**
   * issues: concatenacion de data */
  //const issues: any | null = data ? data : null;
  // console.log("data",issues);
  /**
   * isEmpty: 
   * si data existe y [0] existe y si su tamaño es 0 return true */
  /**
   * isRefreshing: 
   * isValidating === true y data:existe y data.length === size
   */
  //const isRefreshing = isValidating && (typeof data !== 'undefined');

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
    //mutate()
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
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [{
      label: 'Dataset 1',
      fill: false,
      borderColor: '#42A5F5',
      yAxisID: 'y',
      tension: .4,
      data: [65, 59, 80, 81, 56, 55, 10]
    }, {
      label: 'Dataset 2',
      fill: false,
      borderColor: '#00bb7e',
      yAxisID: 'y1',
      tension: .4,
      data: [28, 48, 40, 19, 86, 27, 90]
    }]
  };

  const [products, setProducts] = React.useState<any>([
    { id: "1", nombre: "Documento 1", tipo: "pdf" },
    { id: "2", nombre: "Documento 2", tipo: "mp4" },
    { id: "3", nombre: "Documento 3", tipo: "pdf" },
    { id: "4", nombre: "Documento 4", tipo: "mp4" },
    { id: "5", nombre: "Documento 5", tipo: "pdf" },
    { id: "6", nombre: "Documento 6", tipo: "pdf" },
  ]);

  const [multiAxisData, setMultiAxisData] = React.useState<any>(multiAxisDataInitial);
  const [multiAxisOptions, setMultiAxisOptions] = React.useState<any>(multiAxisOptionsInitial);

  const [visible, setVisible] = React.useState(false);
  const [nestedVisible, setNestedVisible] = React.useState(false);
  //localStorage.theme = 'dark';
  const data3:any = data2[0];

  return (
    <>
      {/**Tercera Columna
        * Opcion
        */}
      {/**Herramientas de la opcion*/}
      <div className="flex flex-col w-full h-full px-4 py-4 overflow-y-auto bg-gray-50">
        <TabView scrollable>
          {data2.map((element:any, index:number)=>{
            return(<TabPanel key={index} header={element.data.name} >
              <DashboardSingle key={index} dashboardData={element.data}/>
            </TabPanel>);
          })}
        </TabView>
      </div>
    </>
  );
}

export default DashboardInitial;
