import React from 'react';
import Image from 'next/image';
import { Dialog } from 'primereact/dialog';
import { IconImage } from 'types/icons/Icon';

interface PropsModalDetail {
  visible: boolean;
  close: () => void;
  icon: IconImage
}


const ModalDetailIcon = ({visible, close, icon}: PropsModalDetail) => {
  return (
    <>
      <Dialog
        header={icon?.name}
        draggable={false}
        visible={visible}
        onHide={close}
        className='w-11/12 md:w-7/12'
      >
        <div className='space-y-3'>
          <div className='flex items-center justify-center align-center bg-black' style={{ minHeight: "24rem" }}>
            <div className="flex items-center justify-center align-center p-5">
              <img src={icon?.url!} style={{ maxHeight: "65vh" }} draggable={false} />
            </div>
          </div>
        </div>

      </Dialog>
    </>
  );
}
export default ModalDetailIcon;
