import { begindDateExamLocal, endDateExamLocal, toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import Link from 'next/link';
import React from 'react'
import { UrlObject } from 'url';


interface PropsButtonExamDate {
  label: string;
  href: UrlObject;
  exam: any
}
 const ButtonExamDate = ({ exam, href, label }: PropsButtonExamDate) => {

  const fechaValidaParaResolverExamen = (examItem: any) => {
    let begind_date_local = begindDateExamLocal(examItem);
    let end_date_local = endDateExamLocal(examItem);
    return Date.now() > Date.parse(begind_date_local) && Date.now() < Date.parse(end_date_local);
  }

  return (
    <>
    <Link href={href}>
      {
        fechaValidaParaResolverExamen(exam) ?
          (
            <button className="text-indigo-600 hover:text-indigo-900">
              {label}
            </button>
          )
          :
          (
            <button className="disabled:text-gray-300 disabled:opacity-50 cursor-not-allowed" disabled >
              {label}
            </button>
          )
      }
    </Link>
    </>
    )
}

export default ButtonExamDate
