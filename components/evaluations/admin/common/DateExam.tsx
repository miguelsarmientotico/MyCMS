import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import React from 'react'

const DateExam = ({ exam }: any) => {
  return (
    <div>
      <div className="text-sm text-gray-900">Inicio: {toStringBegindDateExamLocal(exam)}</div>
      <div className="text-sm text-gray-500">Fin: {toStringEndDateExamLocal(exam)}</div>
    </div>)
}

export default DateExam
