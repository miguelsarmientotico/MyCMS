import React from 'react';
import Image from 'next/image';

interface PropsLoading {
  dialogState: boolean;
  loading?: null | number;
}
export const DialogLoading = ({ dialogState, loading }: PropsLoading) => {
  return <DialogLoadingV2 dialogState={dialogState} loading={loading} />
}

export const DialogLoadingV1 = (propsLoading: PropsLoading) => {
  console.log("dialog loading", propsLoading);
  return (
    <div
      className={`${propsLoading.dialogState ? '' : 'hidden'} absolute z-50 flex items-center justify-center w-screen h-screen bg-black bg-opacity-20`}
    >
      {propsLoading.loading && <span className="text-4xl text-white">{propsLoading.loading}%</span>}
      <div className="fixed h-52 w-52">
        <Image src="/icon-animated/353-animated-background-4.gif" alt="Logo" layout="fill" objectFit="cover" />
      </div>
    </div>
  );
}

const DialogLoadingV2 = ({ dialogState, loading }: PropsLoading) => {
  return (
    <div id="spinner2" className={`${dialogState ? "" : "hidden"} bg-black bg-opacity-30`}
    >
      <div className='flex items-center justify-center align-center h-full ' >
        <div className="h-52 w-52 flex">
          <div className="relative w-full h-full ">
            <Image src="/icon-animated/353-animated-background-4.gif" alt="Logo" layout="fill" objectFit="contain" />
            <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'> {loading && <span className="text-4xl text-white">{loading}%</span>}</div>
          </div>
          
        </div>
       
      </div>



    </div>
  )
}

