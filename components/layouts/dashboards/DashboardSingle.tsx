import React, {useState, Fragment} from 'react';
import { TabView, TabPanel } from 'primereact/tabview';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Chart } from 'primereact/chart';
import { FcDocument } from '@react-icons/all-files/fc/FcDocument';
import { FcClapperboard } from '@react-icons/all-files/fc/FcClapperboard';
import { FcOrgUnit } from '@react-icons/all-files/fc/FcOrgUnit';
import { FcMindMap } from '@react-icons/all-files/fc/FcMindMap';
import {EventClick} from 'components/elements/common/EventClick';

interface DashboardData {
  dateDocument: any[];
  dateEquipments: any[];
  dateVideo: any[];
  documentRecent: any[];
  documentRecentCount: number;
  documentTotal: number;
  id: number;
  name: string;
  maps: number;
  mapsRecent: number;
  totalEquipments: number;
  videoRecentCount: number;
  videoTotal: number;
  withUrl: number;
  withVideo: number;
}
interface DashboardType {
  dashboardData: DashboardData
}
export const DashboardSingle:React.FC<DashboardType> = ({dashboardData}) => {

//{
        //"documentTotal": 217,
        //"videoTotal": 6,
        //"documentRecentCount": 0,
        //"videoRecentCount": 0,
        //"documentRecent": [],
        //"totalEquipments": 38,
        //"withUrl": 12,
        //"withVideo": 12,
        //"maps": 45,
        //"mapsRecent": 0,
        //"dateDocument": [
            //{
                //"MOUNTH": 12,
                //"YEAR": 2021,
                //"total": 129
            //},
            //{
                //"MOUNTH": 3,
                //"YEAR": 2022,
                //"total": 88
            //}
        //],
        //"dateVideo": [
            //{
                //"MOUNTH": 12,
                //"YEAR": 2021,
                //"total": 2
            //},
            //{
                //"MOUNTH": 2,
                //"YEAR": 2022,
                //"total": 3
            //},
            //{
                //"MOUNTH": 3,
                //"YEAR": 2022,
                //"total": 1
            //}
        //],
        //"dateEquipments": [
            //{
                //"MOUNTH": 9,
                //"YEAR": 2021,
                //"total": 8
            //},
            //{
                //"MOUNTH": 10,
                //"YEAR": 2021,
                //"total": 1
            //},
            //{
                //"MOUNTH": 12,
                //"YEAR": 2021,
                //"total": 3
            //},
            //{
                //"MOUNTH": 3,
                //"YEAR": 2022,
                //"total": 26
            //}
        //]
    //}
  enum meses{
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Setiembre",
    "Octubre",
    "Noviembre",
    "Diciembre"
  }
  const multiAxisOptionsInitial: any = {
    stacked: false,
    maintainAspectRatio: false,
    aspectRatio: .0,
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
    }
  };

  const multiAxisDataInitial = {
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

  const axisRefresh = (menor:any, mayor:any, dateDocument:any, dateVideo:any, dateEquipments:any) => {
    let diffYear = mayor.YEAR-menor.YEAR;
    let numMeses = (mayor.MOUNTH+12*diffYear)-menor.MOUNTH;
    let labels = [];
    let elements = new Array(3);
    elements[0] = {
      label: 'Documentos',
      fill: false,
      borderColor: '#2B3A67',
      yAxisID: 'y',
      tension: .4,
      data: []
    };
    elements[1] = {
      label: 'Videos',
      fill: false,
      borderColor: '#496A81',
      yAxisID: 'y',
      tension: .4,
      data: []
    };
    elements[2] = {
      label: 'Equipamentos',
      fill: false,
      borderColor: '#66999B',
      yAxisID: 'y',
      tension: .4,
      data: []
    };
    let i = 0;
    while(i < numMeses+1){
      console.log("i :", i%12);
      let mes = meses[(menor.MOUNTH+i-1)%12 ];
      labels.push(mes);
      let doc = dateDocument.find((element:any) => meses[element.MOUNTH-1]===mes);
      doc?elements[0].data.push(doc.total):elements[0].data.push(0);
      doc = dateVideo.find((element:any) => meses[element.MOUNTH-1]===mes);
      doc?elements[1].data.push(doc.total):elements[1].data.push(0);
      doc = dateEquipments.find((element:any) => meses[element.MOUNTH-1]===mes);
      doc?elements[2].data.push(doc.total):elements[2].data.push(0);
      i++;
    }
    console.log("labels",labels);
    console.log("ele jflkasd",elements);
    setMultiAxisData({
      labels: [...labels],
      datasets: [...elements]
    });
  };
  

  React.useEffect(()=>{
    let menor = {
      YEAR: 9999,
      MOUNTH: 13,
    };
    let mayor = {
      YEAR: 0,
      MOUNTH: 0,
    };
    const dashdata = [
      ...dashboardData.dateDocument,
      ...dashboardData.dateVideo,
      ...dashboardData.dateEquipments,
    ]
    console.log("dashdata", dashdata);
    dashdata.map(data=>{
      if(data.YEAR < menor.YEAR){
        menor.YEAR=data.YEAR;
      }
      if(data.YEAR > mayor.YEAR){
        mayor.YEAR=data.YEAR;
      }
    });   
    dashdata.filter((data)=> data.YEAR === menor.YEAR).map((datam:any)=>{
      if(datam.MOUNTH < menor.MOUNTH){
        menor.MOUNTH = datam.MOUNTH;
      }
    });
    dashdata.filter((data)=> data.YEAR === mayor.YEAR).map((datam:any)=>{
      if(datam.MOUNTH > mayor.MOUNTH){
        mayor.MOUNTH = datam.MOUNTH;
      }
    });
    axisRefresh(menor, mayor, dashboardData.dateDocument, dashboardData.dateVideo, dashboardData.dateEquipments);
    console.log("menor", menor);
    console.log("mayor", mayor);

  },[dashboardData]);

  const [products, setProducts] = React.useState<any>([...dashboardData.documentRecent
  ]);

  const [multiAxisData, setMultiAxisData] = React.useState<any>(multiAxisDataInitial);
  const [multiAxisOptions, setMultiAxisOptions] = React.useState<any>(multiAxisOptionsInitial);

  const [visible, setVisible] = React.useState(false);
  const [nestedVisible, setNestedVisible] = React.useState(false);
  const getTipo = (rowData:any) => {
    console.log("tipo", rowData.documentType)
    switch(rowData.documentType){
      case 0:
        return 'Icono';
      case 2:
        return 'Documento';
      case 3:
        return 'Video';
      case 5:
        return 'Imagen';
      default: 
        return 'Error';
    }
  };
  console.log("dashboardData", dashboardData);
  return (
          <>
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
                    {dashboardData.documentTotal}
                  </p>
                  <p className="w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                    <span className="text-green-400">{dashboardData.documentRecentCount} nuevos</span> subidos recientemente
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
                    {dashboardData.videoTotal}
                  </p>
                  <p className="w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                    <span className="text-green-400">{dashboardData.videoRecentCount} nuevos</span> subidos recientemente
                  </p>
                </div>
              </div>
              <div className="w-full h-auto px-4 py-2 xl:w-1/4 lg:w-1/2">
                <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl space-y-2">
                  <div className="absolute right-3 top-3">
                    <FcOrgUnit className="w-12 h-12" />
                  </div>
                  <p className="flex flex-row items-center w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                    <p className="w-4/5">
                      Equipos Subidos:
                    </p>
                    <p className="w-1/5 text-base font-bold text-gray-800 align-middle">
                      {dashboardData.totalEquipments}
                    </p>
                  </p>
                  <p className="flex flex-row items-center w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                    <p className="w-4/5">
                      Cantidad con Despiece:
                    </p>
                    <p className="w-1/5 font-semibold">
                      {dashboardData.withUrl}
                    </p>
                  </p>
                  <p className="flex flex-row items-center w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                    <p className="w-4/5">
                      Cantidad con Videos:
                    </p>
                    <p className="w-1/5 font-semibold">
                      {dashboardData.withVideo}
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
                    {dashboardData.maps}
                  </p>
                  <p className="w-4/5 text-sm font-medium text-gray-600 align-middle min-h-8">
                    <span className="text-green-400">{dashboardData.mapsRecent} nuevos</span> subidos recientemente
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
                    <DataTable value={products} header="Documentos Subidos" responsiveLayout="scroll" scrollable scrollHeight="flex" emptyMessage="No Existen Documentos Recientes">
                      <Column field="id" header="ID" />
                      <Column field="name" header="Nombre" />
                      <Column  header="Tipo" body={getTipo} />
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
              <div className="w-full h-auto px-4 py-2 xl:w-1/2 lg:w-1/2">
                <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl">
                  <p className="w-4/5 text-xl font-semibold text-gray-600 align-middle min-h-8">
                    Documentos
                  </p>
                  <div className="p-6">
                    <Chart type="bar" data={multiAxisData} options={multiAxisOptions} />
                  </div>
                </div>
              </div>
              <div className="w-full h-auto px-4 py-2 xl:w-1/2 lg:w-1/2">
                <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl">
                  <p className="w-4/5 text-xl font-semibold text-gray-600 align-middle min-h-8">
                    Equipos
                  </p>
                  <div className="p-6">
                    <Chart type="pie" data={multiAxisData} options={multiAxisOptions} />
                  </div>
                </div>
              </div>
              <div className="w-full h-auto px-4 py-2 xl:w-1/2 lg:w-1/2">
                <div className="relative flex flex-col w-full h-auto px-4 py-4 bg-white border-2 border-gray-200 shadow-lg rounded-2xl">
                  <p className="w-4/5 text-xl font-semibold text-gray-600 align-middle min-h-8">
                    Planos

                  </p>
                  <div className="p-6">
                    <Chart type="radar" data={multiAxisData} options={multiAxisOptions} />
                  </div>
                </div>
              </div>
            </div>
          </>
  );
};

