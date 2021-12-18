import React from 'react';
import Image from 'next/image';

interface PropsLoading{
  dialogState: boolean
}

export const DialogLoading = (propsLoading:PropsLoading) => {
  console.log("dialog loading", propsLoading);
  return (
    <div
      className={`${propsLoading.dialogState? '':'hidden'} absolute z-100 flex items-center justify-center w-screen h-screen bg-black bg-opacity-20`}
    >
      <div className="fixed h-52 w-52">
        <Image src="/icon-animated/353-animated-background-4.gif" alt="Logo" layout="fill" objectFit="cover" />
      </div>
    </div>
  );
}

