import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';

import Link from 'next/link';
import { useRouter } from 'next/router';
import { Button } from 'primereact/button';
import React from 'react'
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


const LEVEL = 1;
const FILE = 2;
export const InteractivoBreadcrumb = ({ breadcrumb }: PropsBread) => {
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

interface PropsHeaderTitleBread {
  title: string;
  breadcrumbFile?: BreadCrumb[];
  
}
export const HeaderTitleBread = ({title, breadcrumbFile}: PropsHeaderTitleBread) => {
  return <div className='mx-6'>
  <div className='text-3xl dark:text-white text-black font-bold'>{title}</div>
  <div className='w-full h-1 dark:bg-white bg-gray-900'></div>
  <div className='my-2 mb-5'>
    <CustomButtonBack />
    {breadcrumbFile && <InteractivoBreadcrumb breadcrumb={breadcrumbFile}></InteractivoBreadcrumb>}
  </div>
</div>
}