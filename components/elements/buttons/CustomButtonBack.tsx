import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from 'api/FetchData/evaluations/UtilDate';
import { useRouter } from 'next/router';
import React from 'react'

const CustomButtonBack = () => {
    const router = useRouter();
    return (
        <button className='bg-blue-700 p-1 rounded-md' onClick={router.back}>
            <i className='pi pi-chevron-left text-white' /><span className='text-white'>Atras</span>
        </button>)
}

export default CustomButtonBack
