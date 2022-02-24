import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import React from 'react'

const OptionExam = ({ title, status }: any) => {
  return (
    <div>
      {status == 1 ? (<span className="option-success ">
        <i className="pi pi-check" />
      </span>) : <span className="option-danger ">
        <i className="pi pi-times" />
      </span>}
      {title}
    </div>)
}

export default OptionExam
