import React, { useState } from 'react';
import { QrReader } from 'react-qr-reader';
import {useRouter} from 'next/router';

const ReadQR = (props:any) => {
  const [data, setData] = useState<any>('No result');
  const router = useRouter();

  return (
    <>
      <QrReader
        constraints={{
          facingMode: 'environment'
        }}
        onResult={(result:any, error:any) => {
          if (!!result) {
            setData(result?.text);
            //router.push(`${result?.text}`);
          }
          if (!!error) {
            console.info(error);
          }
        }}
      />
    </>
  );
};
export default ReadQR;
