import React, { useEffect, useRef, useState } from 'react';


interface PropsErrorMessageForm {
  errors: string[]
}

const ErrorMessageForm = ({ errors }: PropsErrorMessageForm) => {
  if (errors.length > 0) {
    return (<div className='mb-2'>
      {
        errors.map(message => {
          return <div><small className="p-error p-d-block">- {message}</small></div>
        })
      }
    </div>)
  }
  return <></>;
}


export default ErrorMessageForm;
