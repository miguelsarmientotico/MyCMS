import React from 'react';
import Image from 'next/image';

interface PropsLoading{
  dialogState: boolean;
  loading?: null|number;
}

export const DialogLoading = (propsLoading:PropsLoading) => {
  console.log("dialog loading", propsLoading);
  return (
    <div
      className={`${propsLoading.dialogState? '':'hidden'} absolute z-50 flex items-center justify-center w-screen h-screen bg-black bg-opacity-20`}
    >
      {propsLoading.loading && <span className="text-4xl text-white">{propsLoading.loading}%</span>}
      <div className="fixed h-52 w-52">
        <Image src="/icon-animated/353-animated-background-4.gif" alt="Logo" layout="fill" objectFit="cover" />
      </div>
    </div>
  );
}

