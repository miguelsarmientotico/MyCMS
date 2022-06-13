import { ChevronRightIcon } from '@heroicons/react/solid';
import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';

import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import React from 'react'
import { EnumInteractivoType } from 'types/interactivo/InteractivoProcedure';
import { UrlObject } from 'url';
import { CustomButtonBack } from '../buttons/CustomButtons';

interface BreadCrumb {
  id: number;
  name: string;
  type_data: number; // File o Nivel
}
interface PropsBread {
  breadcrumb: BreadCrumb[];
}

export const BreadcrumbImagenes = ({ breadcrumb }: PropsBread) => {
  const router = useRouter();
  const redirect = (step: BreadCrumb) => {
    if (step.type_data == LEVEL) {
      router.push({
        pathname: '/admin/imagenes',
        query: { id: step.id }
      })
    }
  }
  return <div className="flex flex-row items-center space-x-1">
    {
      breadcrumb.map((enlace, index) => {
        return (
          <div key={index} className="flex flex-row items-center space-x-1 mt-2 ">
            {
              index !== 0 ?
                <span
                  className="text-xs dark:text-white"
                >
                  <ChevronRightIcon className="w-4 h-4" />
                </span>
                :
                null
            }
            <span
              className="text-xs cursor-pointer dark:text-white"
              onClick={() => redirect(enlace)}
            >
              {enlace.name}
            </span>
          </div>
        );
      })
    }
  </div>
}


const InteractivoBreadcrumb2 = ({ breadcrumb }: PropsBread) => {
  const router = useRouter();
  const redirect = (step: BreadCrumb) => {
    if (step.type_data == LEVEL) {
      router.push({
        pathname: '/admin/interactivos/navigation',
        query: { id: step.id }
      })
    }
  }
  return <div className="flex flex-row items-center space-x-1">
    {
      breadcrumb.map((enlace, index) => {
        return (
          <div key={index} className="flex flex-row items-center space-x-1 mt-2 ml-2">
            {
              index !== 0 ?
                <span
                  className="text-xs dark:text-white"
                >
                  <ChevronRightIcon className="w-4 h-4" />
                </span>
                :
                null
            }
            <span
              className="text-xs cursor-pointer dark:text-white"
              onClick={() => redirect(enlace)}
            >
              {enlace.name}
            </span>
          </div>
        );
      })
    }
  </div>
}


const LEVEL = 1;
const FILE = 2;
export const InteractivoBreadcrumb = ({ breadcrumb }: PropsBread) => {

  return <InteractivoBreadcrumb2 breadcrumb={breadcrumb} />;

}

export const InteractivoBreadcrumb1 = ({ breadcrumb }: PropsBread) => {
  const router = useRouter();

  const redirect = (step: BreadCrumb) => {
    if (step.type_data == LEVEL) {
      router.push({
        pathname: '/admin/interactivos/navigation',
        query: { id: step.id }
      })
    }
  }

  return <div className='text-black dark:text-white mt-2'>
    {
      breadcrumb.map((step) => {
        return (
          <>
            <span className='hover:bg-gray-300 cursos-pointer' onClick={() => redirect(step)}>{step.name}</span>
            <i className='pi pi-chevron-right'></i>
          </>
        )
      })
    }
  </div>
}

interface PropsHeaderTitleBread extends PropsHeaderTitle {
  breadcrumbFile?: BreadCrumb[];
}
interface PropsHeaderTitle {
  title: string;
  children?: any;
}

export const HeaderTitle = ({ title, children }: PropsHeaderTitle) => {
  return <div className='text-xl font-extrabold font-nunito dark:text-white'>{title}{children}</div>
}
export const HeaderHr = () => {
  return <div className='w-full h-1 dark:bg-white bg-gray-900'></div>
}

export const HeaderTitleBread = ({ title, breadcrumbFile }: PropsHeaderTitleBread) => {
  return <div className='mx-6'>
    <HeaderTitle title={title} />
    <HeaderHr />
    <div className='my-2 mb-5'>
      <CustomButtonBack />
      {breadcrumbFile && <InteractivoBreadcrumb breadcrumb={breadcrumbFile}></InteractivoBreadcrumb>}
    </div>
  </div>
}


interface PropsHeaderTitleBreadInteractivo {
  title: string;
  breadcrumb: BreadCrumbTotal[];
}
interface BreadCrumbTotal {
  id: number;
  name: string;
  type_data: EnumTypeData;
  documentType: EnumDocumentFileType;
}
enum EnumTypeData {
  LEVEL = 1,
  FILE = 2,
  EQUIPMENT = 3,
  PLANE = 4,
  PLANT = 5,
  PROCEDURE = 6,
}
enum EnumDocumentFileType {
  EQUIPMENT = 10,
  PIDS = 11,
  PFDS = 12,
}

export const HeaderTitleBreadInteractivo = ({ title, breadcrumb }: PropsHeaderTitleBreadInteractivo) => {
  return <div className='mx-6'>
    <HeaderTitle title={title} />
    <HeaderHr />
    <div className='my-2 mb-5'>
      <CustomButtonBack />
      {breadcrumb && <InteractivoBreadcrumbType2 breadcrumb={breadcrumb} />}
    </div>
  </div>
}



interface PropsInteractivoBreadcrumbType2 {
  breadcrumb: BreadCrumbTotal[];
}
const InteractivoBreadcrumbType2 = ({ breadcrumb }: PropsInteractivoBreadcrumbType2) => {
  const router = useRouter();

  const redirectFile = (stepFile: BreadCrumbTotal) => {
    switch (stepFile.documentType) {
      case EnumDocumentFileType.EQUIPMENT:
        router.push({
          pathname: '/admin/interactivos/equipos',
          query: { id: stepFile.id }
        })
        break;
      case EnumDocumentFileType.PIDS:
        router.push({
          pathname: '/admin/interactivos/procedures',
          query: { file: stepFile.id }
        })
        break;
      case EnumDocumentFileType.PFDS:
        router.push({
          pathname: '/admin/interactivos/procedures',
          query: { file: stepFile.id, type: EnumInteractivoType.PFD }
        })
        break;
    }

  }

  const redirect = (step: BreadCrumbTotal) => {

    switch (step.type_data) {
      case EnumTypeData.LEVEL:
        router.push({
          pathname: '/admin/interactivos/navigation',
          query: { id: step.id }
        })
        break;
      case EnumTypeData.FILE:
        redirectFile(step);
        break;
      case EnumTypeData.EQUIPMENT:
        router.push({
          pathname: '/admin/interactivos/equipos/partes',
          query: { equipo: step.id }
        })
        break;
     
    }

  }
  return <div className="flex flex-row flex-wrap items-center space-x-1">
    {
      breadcrumb.map((enlace, index) => {
        return (
          <div key={index} className="flex flex-row items-center space-x-1 mt-2 ml-2">
            {
              index !== 0 ?
                <span
                  className="text-xs dark:text-white"
                >
                  <ChevronRightIcon className="w-4 h-4" />
                </span>
                :
                null
            }
            <span
              className="text-xs cursor-pointer dark:text-white"
              onClick={() => redirect(enlace)}
            >
              {enlace.name}
            </span>
          </div>
        );
      })
    }
  </div>
}