import { EnumExamDateStatus } from 'api/FetchData/evaluations/ExamsService';
import { begindDateExamLocal, endDateExamLocal, toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import Link from 'next/link';
import React from 'react'
import { UrlObject } from 'url';


interface PropsButtonExamDate {
  label: string;
  href: UrlObject;
  exam: any
}

interface ButtonLink {
  href: UrlObject,
  label: string,
  disabled?: boolean;
}
const ButtonLink = ({ href, label, disabled = false }: ButtonLink) => {

  if (disabled) {
    return <Link href={href}>

      <button className="disabled:text-gray-300 disabled:opacity-50 cursor-not-allowed" disabled >
        {label}
      </button>

    </Link>
  } else {

    return <Link href={href}>
      {
        <button className="text-indigo-600 hover:text-indigo-900">
          {label}
        </button>
      }
    </Link>
  }
}
const ButtonExamDate = ({ exam, href, label }: PropsButtonExamDate) => {

  const fechaValidaParaResolverExamen = (examItem: any) => {
    let begind_date_local = begindDateExamLocal(examItem);
    let end_date_local = endDateExamLocal(examItem);
    return Date.now() > Date.parse(begind_date_local) && Date.now() < Date.parse(end_date_local);
  }



  switch (exam?.customStatusExam) {
    case EnumExamDateStatus.PASADO_RESUELTO:
      return <ButtonLink href={href} label="Resuelto" disabled={true}/>;
    case EnumExamDateStatus.PASADO_SIN_REVOLVER:
      return <ButtonLink href={href} label="Fecha Vencida" disabled={true}/>;
    case EnumExamDateStatus.PRESENTE:
      return <ButtonLink href={href} label="Resolver" />
    case EnumExamDateStatus.FUTURO:
      return <ButtonLink href={href} label="Resolver" disabled />
    default:
      return <></>
  }



}

export default ButtonExamDate
